import express from "express"

import { WebClient } from "@slack/web-api"

import dotenv from "dotenv"
import messageRoute from "./message/messasge.js"


import swaggerUi from "swagger-ui-express";
import fs from "fs";



dotenv.config()

const app  = express()




// Load swagger.json
const swaggerDocument = JSON.parse(fs.readFileSync("./swagger.json", "utf-8"));

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));


// middleware 

app.use(express.json())




const client =new WebClient(process.env.SLACK_BOT_TOKEN)



// search channel 

app.get("api/channel/:name", async (req, res) => {
  try {
    const  name = req.params.name;

    const result = await client.conversations.list({ limit: 100 });

    if (!result.ok) {
      return res.status(500).json({ success: false, message: result.error });
    }

    const channel = result.channels.find(ch => ch.name === name);

    if (channel) {
      return res.json({ success: true, id: channel.id });
    } else {
      return res.status(404).json({ success: false, message: "Channel not found" });
    }
  } catch (error) {
    return res.status(500).json({ success: false, message: error.data || error.message });
  }
});



// message route 

app.use('/api' , messageRoute)













app.listen(process.env.PORT,()=>{
    console.log("running on ",process.env.PORT);
    
})