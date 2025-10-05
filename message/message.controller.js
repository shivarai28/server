import { WebClient } from "@slack/web-api"
import dotenv from "dotenv";



dotenv.config()
const client =new WebClient(process.env.SLACK_BOT_TOKEN)




export const sendMessage =  async(req,res)=>{

   try {
     const channel = req.params.channel;

     
     const {text} = req.body



    const send = await client.chat.postMessage({channel,text})

    res.status(200).json({success:true,message:"message sent successfully",id:send.ts})
    
   } catch (error) {
        res.status(500).json({success:false,erorr:error})
   }
   
}


export const sheduledMessage = async(req,res,)=>{
      
    try {
          const {postAt,text} = req.body
        const post_at = Math.floor(new Date(postAt).getTime() / 1000);

 const channel = req.params.channel;
        const result = await client.chat.scheduleMessage({channel,text,post_at})

        res.json({ ok: true, scheduled_message_id: result.scheduled_message_id });

    } catch (error) {
          res.status(500).json({success:false,erorr:error})
    }
    


}



export const retrieveMessage = async(req,res)=>{
     
    try {
      
     const ts = req.params.ts
      const channel = req.params.channel;

        const result =await client.conversations.history({channel,
      latest: ts,
      inclusive: true,
      limit: 1,})
        res.json({ ok: true, data: result.messages});

    } catch (error) {
          res.status(500).json({success:false,erorr:error})
    }
    

  
  
  



}



export const updateMessage = async(req,res)=>{

  try {
    const ts = req.params.ts
    const channel = req.params.channel
    const{ newText }= req.body

    const result = await client.chat.update({channel,ts,text:newText})
     res.status(200).json({success:true,message:"message updated successfully" , data:result.message})
  } catch (error) {
    res.status(500).json({success:false,message:error.message})
  }
    

}


export const deleteMessage = async(req,res)=>{
   const ts = req.params.ts
    const channel = req.params.channel
    try {
          
    const result = await client.chat.delete({channel,ts})

    res.status(200).json({success:true,message:"message deleted successfully"})
    } catch (error) {
         res.status(500).json({success:false,erorr:error.message})
    }
   
  
    
}