import { Message } from '../models/Message.js';

export async function createMessage(req, res) {
  const msg = await Message.create(req.body);
  res.status(201).json(msg);
}
