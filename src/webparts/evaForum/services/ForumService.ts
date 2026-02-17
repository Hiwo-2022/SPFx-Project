import { WebPartContext } from '@microsoft/sp-webpart-base';
import { SPFI, spfi, SPFx } from '@pnp/sp';
import '@pnp/sp/webs';
import '@pnp/sp/lists';
import '@pnp/sp/items';
import '@pnp/sp/items/get-all';
import { IQuestion, IAnswer, ITag } from '../models';

export class ForumService {
  private sp: SPFI;

  constructor(context: WebPartContext) {
    this.sp = spfi().using(SPFx(context));
  }

  // Questions Operations
  public async getQuestions(filter?: string, sortBy?: string): Promise<IQuestion[]> {
    try {
      let query = this.sp.web.lists.getByTitle('Questions').items
        .select('Id', 'Title', 'Description', 'Tags', 'Category', 'Votes', 'Author/Title', 'Author/EMail', 'Author/Email', 'Created')
        .expand('Author')
        .top(100);

      if (filter) {
        query = query.filter(filter);
      }

      if (sortBy === 'mostRecent') {
        query = query.orderBy('Created', false);
      } else if (sortBy === 'mostAnswered') {
        query = query.orderBy('AnswerCount', false);
      }

      const items = await query();
      
      return items.map(item => ({
        Id: item.Id,
        Title: item.Title,
        Description: item.Description,
        Tags: item.Tags ? (typeof item.Tags === 'string' ? item.Tags.split(',') : item.Tags) : [],
        Category: item.Category,
        Votes: item.Votes || 0,
        CreatedBy: {
          Title: item.Author?.Title || 'Unknown',
          Email: item.Author?.EMail || item.Author?.Email || ''
        },
        Created: new Date(item.Created)
      }));
    } catch (error) {
      console.error('Error fetching questions:', error);
      return [];
    }
  }

  public async getQuestionById(id: number): Promise<IQuestion | undefined> {
    try {
      const item = await this.sp.web.lists.getByTitle('Questions').items
        .getById(id)
        .select('Id', 'Title', 'Description', 'Tags', 'Category', 'Votes', 'Author/Title', 'Author/EMail', 'Author/Email', 'Created')
        .expand('Author')();

      return {
        Id: item.Id,
        Title: item.Title,
        Description: item.Description,
        Tags: item.Tags ? (typeof item.Tags === 'string' ? item.Tags.split(',') : item.Tags) : [],
        Category: item.Category,
        Votes: item.Votes || 0,
        CreatedBy: {
          Title: item.Author?.Title || 'Unknown',
          Email: item.Author?.EMail || item.Author?.Email || ''
        },
        Created: new Date(item.Created)
      };
    } catch (error) {
      console.error('Error fetching question:', error);
      return undefined;
    }
  }

  public async createQuestion(title: string, description: string, tags: string[], category: string): Promise<IQuestion | undefined> {
    try {
      const result = await this.sp.web.lists.getByTitle('Questions').items.add({
        Title: title,
        Description: description,
        Tags: tags,
        Category: category,
        Votes: 0
      });

      return await this.getQuestionById(result.data.Id);
    } catch (error) {
      console.error('Error creating question:', error);
      return undefined;
    }
  }

  public async updateQuestion(id: number, title: string, description: string, tags: string[], category: string): Promise<IQuestion | undefined> {
    try {
      await this.sp.web.lists.getByTitle('Questions').items.getById(id).update({
        Title: title,
        Description: description,
        Tags: tags,
        Category: category
      });

      return await this.getQuestionById(id);
    } catch (error) {
      console.error('Error updating question:', error);
      return undefined;
    }
  }

  public async updateQuestionVote(id: number, newVoteCount: number): Promise<boolean> {
    try {
      await this.sp.web.lists.getByTitle('Questions').items.getById(id).update({
        Votes: newVoteCount
      });
      return true;
    } catch (error) {
      console.error('Error updating question vote:', error);
      return false;
    }
  }

  public async deleteQuestion(id: number): Promise<boolean> {
    try {
      await this.sp.web.lists.getByTitle('Questions').items.getById(id).delete();
      return true;
    } catch (error) {
      console.error('Error deleting question:', error);
      return false;
    }
  }

  // Answers Operations
  public async getAnswersByQuestionId(questionId: number): Promise<IAnswer[]> {
    try {
      const items = await this.sp.web.lists.getByTitle('Answers').items
        .select('Id', 'QuestionID', 'AnswerText', 'Votes', 'Author/Title', 'Author/EMail', 'Author/Email', 'Created')
        .expand('Author')
        .filter(`QuestionID eq ${questionId}`)
        .orderBy('Created', false)();

      return items.map(item => ({
        Id: item.Id,
        QuestionID: item.QuestionID,
        AnswerText: item.AnswerText,
        Votes: item.Votes || 0,
        CreatedBy: {
          Title: item.Author?.Title || 'Unknown',
          Email: item.Author?.EMail || item.Author?.Email || ''
        },
        Created: new Date(item.Created)
      }));
    } catch (error) {
      console.error('Error fetching answers:', error);
      return [];
    }
  }

  public async createAnswer(questionId: number, answerText: string): Promise<IAnswer | undefined> {
    try {
      const result = await this.sp.web.lists.getByTitle('Answers').items.add({
        QuestionID: questionId,
        AnswerText: answerText,
        Votes: 0
      });

      const item = await this.sp.web.lists.getByTitle('Answers').items
        .getById(result.data.Id)
        .select('Id', 'QuestionID', 'AnswerText', 'Votes', 'Author/Title', 'Author/EMail', 'Author/Email', 'Created')
        .expand('Author')();

      return {
        Id: item.Id,
        QuestionID: item.QuestionID,
        AnswerText: item.AnswerText,
        Votes: item.Votes || 0,
        CreatedBy: {
          Title: item.Author?.Title || 'Unknown',
          Email: item.Author?.EMail || item.Author?.Email || ''
        },
        Created: new Date(item.Created)
      };
    } catch (error) {
      console.error('Error creating answer:', error);
      return undefined;
    }
  }

  public async updateAnswer(id: number, answerText: string): Promise<IAnswer | undefined> {
    try {
      await this.sp.web.lists.getByTitle('Answers').items.getById(id).update({
        AnswerText: answerText
      });

      const item = await this.sp.web.lists.getByTitle('Answers').items
        .getById(id)
        .select('Id', 'QuestionID', 'AnswerText', 'Votes', 'Author/Title', 'Author/EMail', 'Author/Email', 'Created')
        .expand('Author')();

      return {
        Id: item.Id,
        QuestionID: item.QuestionID,
        AnswerText: item.AnswerText,
        Votes: item.Votes || 0,
        CreatedBy: {
          Title: item.Author?.Title || 'Unknown',
          Email: item.Author?.EMail || item.Author?.Email || ''
        },
        Created: new Date(item.Created)
      };
    } catch (error) {
      console.error('Error updating answer:', error);
      return undefined;
    }
  }

  public async updateAnswerVote(id: number, newVoteCount: number): Promise<boolean> {
    try {
      await this.sp.web.lists.getByTitle('Answers').items.getById(id).update({
        Votes: newVoteCount
      });
      return true;
    } catch (error) {
      console.error('Error updating answer vote:', error);
      return false;
    }
  }

  public async deleteAnswer(id: number): Promise<boolean> {
    try {
      await this.sp.web.lists.getByTitle('Answers').items.getById(id).delete();
      return true;
    } catch (error) {
      console.error('Error deleting answer:', error);
      return false;
    }
  }

  // Tags Operations
  public async getTags(): Promise<ITag[]> {
    try {
      const items = await this.sp.web.lists.getByTitle('Tags').items
        .select('Id', 'TagName')();

      return items.map(item => ({
        Id: item.Id,
        TagName: item.TagName
      }));
    } catch (error) {
      console.error('Error fetching tags:', error);
      return [];
    }
  }

  public async createTag(tagName: string): Promise<ITag | undefined> {
    try {
      const result = await this.sp.web.lists.getByTitle('Tags').items.add({
        TagName: tagName
      });

      return {
        Id: result.data.Id,
        TagName: tagName
      };
    } catch (error) {
      console.error('Error creating tag:', error);
      return undefined;
    }
  }

  public async deleteTag(id: number): Promise<boolean> {
    try {
      await this.sp.web.lists.getByTitle('Tags').items.getById(id).delete();
      return true;
    } catch (error) {
      console.error('Error deleting tag:', error);
      return false;
    }
  }

  // Search and Filter
  public async searchQuestions(searchTerm: string): Promise<IQuestion[]> {
    try {
      const filter = `substringof('${searchTerm}', Title) or substringof('${searchTerm}', Description)`;
      return await this.getQuestions(filter);
    } catch (error) {
      console.error('Error searching questions:', error);
      return [];
    }
  }

  public async filterByTag(tag: string): Promise<IQuestion[]> {
    try {
      const filter = `substringof('${tag}', Tags)`;
      return await this.getQuestions(filter);
    } catch (error) {
      console.error('Error filtering by tag:', error);
      return [];
    }
  }

  public async filterByCategory(category: string): Promise<IQuestion[]> {
    try {
      const filter = `Category eq '${category}'`;
      return await this.getQuestions(filter);
    } catch (error) {
      console.error('Error filtering by category:', error);
      return [];
    }
  }
}
