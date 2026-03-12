import fs from "fs/promises";
import csv from "async-csv";
import { ObjectId } from "mongodb";

import path from "path";
import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function readCsv() {
  try {
    const fileContent = await fs.readFile(FILE_PATH, "utf-8");
    if (!fileContent.trim()) {
      return [];
    }

    const rows = await csv.parse(fileContent);
    if (!rows.length) return [];

    const [header, ...dataRows] = rows;

    return dataRows.map((row) => {
      const obj = {};
      header.forEach((key, idx) => {
        obj[key] = row[idx] ?? null;
      });
      return obj;
    });
  } catch (err) {
    if (err.code === "ENOENT") return [];
    throw err;
  }
}

export async function writeCsv(users) {
  if (!users.length) {
    await fs.writeFile(FILE_PATH, "", "utf-8");
    return;
  }
  const header = Object.keys(users[0]);
  const rows = users.map((user) => header.map((key) => user[key]));
  const csvData = await csv.stringify([header, ...rows]);
  await fs.writeFile(FILE_PATH, csvData, "utf-8");
}

export async function importReportsFromCsv(req, res) {
  try {
    if (!req.user) {
      return res.status(401).json({ msg: "Unauthorized" });
    }

    if (!req.files || !req.files.csvFile) {
      return res.status(400).json({ msg: "csvFile is required" });
    }

    const csvFile = req.files.csvFile;
    const fileContent = csvFile.data.toString("utf-8");

    if (!fileContent.trim()) {
      return res.status(400).json({ msg: "CSV file is empty" });
    }

    const rows = await csv.parse(fileContent);

    if (!rows.length || rows.length < 2) {
      return res.status(400).json({ msg: "CSV structure is invalid" });
    }

    const [header, ...dataRows] = rows;

    const requiredColumns = ["message", "urgency", "category"];
    const normalizedHeader = header.map((col) => col.trim());

    const hasAllColumns = requiredColumns.every((col) =>
      normalizedHeader.includes(col),
    );

    if (!hasAllColumns) {
      return res.status(400).json({
        msg: "CSV structure is invalid. Required columns: message, urgency, category",
      });
    }

    const reportsToInsert = dataRows.map((row) => {
      const rowObj = {};

      normalizedHeader.forEach((key, index) => {
        rowObj[key] = row[index]?.trim() ?? "";
      });

      return {
        userId: req.user.id,
        message: rowObj.message,
        urgency: rowObj.urgency,
        category: rowObj.category,
        sourceType: "csv",
        createdAt: new Date(),
      };
    });

    if (!reportsToInsert.length) {
      return res.status(400).json({ msg: "CSV contains no data rows" });
    }

    const invalidRowExists = reportsToInsert.some(
      (report) =>
        !report.message?.trim() ||
        !report.urgency?.trim() ||
        !report.category?.trim(),
    );

    if (invalidRowExists) {
      return res.status(400).json({
        msg: "CSV contains invalid rows",
      });
    }

    const reportsCollection = req.mongoConn.collection("reports");

    const result = await reportsCollection.insertMany(reportsToInsert);

    const insertedIds = Object.values(result.insertedIds);

    const insertedReports = await reportsCollection
      .find({ _id: { $in: insertedIds } })
      .toArray();

    return res.status(201).json({
      importedCount: insertedReports.length,
      reports: insertedReports,
    });
  } catch (err) {
    if (err.message.includes("CSV")) {
      return res.status(400).json({ msg: err.message });
    }

    return res.status(500).json({ msg: err.message });
  }
}

export async function sendingReport(req, res) {
  try {
    const reportCollection = req.mongoConnReports.collection("reports");

    const user = req.user;
    const { message, category, urgency } = req.body;

    if (!message || !category || !urgency) {
      return res.status(400).json({ msg: "One of the fields is empty" });
    }
    let imagePath 
    if (req.files && req.files.image) {
      const image = req.files.image;

      const uploadsDir = path.join(__dirname, "../uploads");
      const fullPath = path.join(uploadsDir, image.name);
      imagePath = `/uploads/${image.name}`;
      await image.mv(fullPath);
    }
    const result = await reportCollection.insertOne({
      userId: new ObjectId(user.id),
      category,
      urgency,
      message,
      sourceType: "manual",
      imagePath,
      createdAt: new Date()
    });
    res.status(201).json({
      message: "Report created",
      insertedId: result.insertedId,
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

export async function getReports(req, res) {
  try {
    const reportsCollection = req.mongoConnReports.collection("reports");
    const usersCollection = req.mongoConn.collection("users");

    const user = req.user;

    const { agentCode, category, urgency } = req.query;

    const filter = {};

    if (user.role === "admin") {
      if (agentCode) {
        const foundUser = await usersCollection.findOne({ agentCode });
        if (!foundUser) {
          return res.status(400).json({ reports: [] });
        }
        filter.userId = foundUser._id;
      }
      if (category) {
        filter.category = category;
      }
      if (urgency) {
        filter.urgency = urgency;
      }
    } else if (user.role === "agent") {
      filter.userId = new ObjectId(user.id);
      if (category) {
        filter.category = category;
      }
      if (urgency) {
        filter.urgency = urgency;
      }
    } else {
      return res.status(403).json({ message: "Forbidden" });
    }
    const reports = await reportsCollection.find(filter).toArray();
    return res.status(200).json({ reports });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

export async function getReportById(req, res) {
  try {
    const { id } = req.params;
    const user = req.user;
    const reportCollection = req.mongoConnReports.collection("reports");
    console.log(id);

    if (!ObjectId.isValid(id)) {
      return res.status(404).json({ msg: "Report not found" });
    }
    const report = await reportCollection.findOne({ _id: new ObjectId(id) });
    if (!report) return res.status(404).json({ msg: "Report not found" });
    if (user.role === "agent") {
      if (report.userId.toString() !== user.id) {
        return res.status(403).json({ msg: "Forbidden" });
      }
    }
    return res.json({ report });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
