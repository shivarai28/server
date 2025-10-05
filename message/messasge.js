import express from "express"
import { deleteMessage, retrieveMessage, sendMessage, sheduledMessage, updateMessage } from "./message.controller.js"



const router = express.Router()







router.post('/:channel/send', sendMessage)

router.post('/:channel/sheduled' , sheduledMessage)

router.get('/:channel/:ts' , retrieveMessage)


router.patch('/:channel/:ts' , updateMessage)


router.delete('/:channel/:ts' , deleteMessage)







export default router;