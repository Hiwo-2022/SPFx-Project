export interface IQuestion {
  Id: number;
  Title: string;
  Description: string;
  Tags: string[];
  Category: string;
  Votes: number;
  CreatedBy: {
    Title: string;
    Email: string;
  };
  Created: Date;
  AnswerCount?: number;
}
