export interface FeedbackPayload {
  rating: number;
  comment: string;
  authorName?: string;
}
export interface FeedbackItem extends FeedbackPayload {
  _id: string;
  createdAt: string;
}
export interface FeedbackList { items: FeedbackItem[]; page: number; limit: number; total: number; }
