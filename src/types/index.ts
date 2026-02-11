export interface Message {
  _id: string;
  message: string;
  author: string;
  createdAt: string;
}

export interface CreateMessageRequest {
  message: string;
  author: string;
}

export interface FetchMessagesParams {
  after?: string;
  before?: string;
  limit?: number;
}

export interface SendMessageParams {
  message: string;
  author: string;
}