import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API routes
  app.post("/api/send-reminders", async (req, res) => {
    const { students, task } = req.body;

    if (!students || !task) {
      return res.status(400).json({ error: "Students and task are required" });
    }

    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: parseInt(process.env.EMAIL_PORT || "587"),
      secure: process.env.EMAIL_PORT === "465",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    try {
      const sendPromises = students.map((student: any) => {
        const mailOptions = {
          from: process.env.EMAIL_FROM || process.env.EMAIL_USER,
          to: student.email,
          subject: `Reminder: Upcoming Deadline for ${task.title}`,
          text: `Hi ${student.name},\n\nThis is a friendly reminder that the deadline for the task "${task.title}" is approaching on ${task.deadline}.\n\nDescription: ${task.description}\n\nPlease make sure to submit your work on time.\n\nBest regards,\nAssignment Portal Team`,
        };
        return transporter.sendMail(mailOptions);
      });

      await Promise.all(sendPromises);
      res.json({ success: true, message: `Reminders sent to ${students.length} students.` });
    } catch (error) {
      console.error("Error sending emails:", error);
      res.status(500).json({ error: "Failed to send reminders. Please check email configuration." });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
