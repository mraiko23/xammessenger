class Message {
  constructor(fromUserId, toUserId, content, attachment = null) {
    this.id = Date.now().toString();
    this.fromUserId = fromUserId;
    this.toUserId = toUserId;
    this.content = content;
    this.attachment = attachment; // { type: 'image'|'video'|'file', filename: string, originalName: string }
    this.timestamp = new Date();
  }
}

module.exports = Message;
