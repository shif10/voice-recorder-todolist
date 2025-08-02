import express from "express";
import s3 from "../s3.js";
import Notes from "../models/note.js";
const router = express.Router();

router.post("/save-note", async (req, res) => {
  const { text, user } = req.body;

  if (!text || !user) {
    throw Error("Text or User is missing");
  }
  const fileName = `${user}-${Date.now()}.txt` 

  const buffer = Buffer.from(text, "utf-8");
  const params = {
    Bucket: process.env.S3_BUCKET,
    Key: fileName,             
    Body: buffer,             
    ContentType: "text/plain",  
  };
  

  try {
    const data = await s3.upload(params).promise();
    const newNote = new Notes({ text,user,s3Url:data.location});
    await newNote.save()
    res.status(200).json({message:"Saved",url:data.location})
  } catch (err) {

    res.status(500).json({ error: 'S3 upload failed', detail: err.message });
  }

});
export default router;
