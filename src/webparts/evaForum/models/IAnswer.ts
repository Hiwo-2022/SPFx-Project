export interface IAnswer {
  Id: number;
  QuestionID: number;
  AnswerText: string;
  Votes: number;
  CreatedBy: {
    Title: string;
    Email: string;
  };
  Created: Date;
}
