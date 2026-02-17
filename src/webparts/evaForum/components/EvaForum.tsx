import * as React from "react";
import styles from "./EvaForum.module.scss";
import type { IEvaForumProps } from "./IEvaForumProps";
import { ForumService } from "../services/ForumService";
import { IQuestion, IAnswer, ITag } from "../models";
import { QuestionsList } from "./QuestionsList";
import { QuestionDetail } from "./QuestionDetail";
import { AskQuestionForm } from "./AskQuestionForm";
import { AddAnswerForm } from "./AddAnswerForm";
import { AdminPanel } from "./AdminPanel";
import {
  MessageBar,
  MessageBarType,
  CommandBar,
  ICommandBarItemProps,
} from "@fluentui/react";

export enum ViewType {
  QuestionsList = "QuestionsList",
  QuestionDetail = "QuestionDetail",
  AskQuestion = "AskQuestion",
  AddAnswer = "AddAnswer",
  EditQuestion = "EditQuestion",
  EditAnswer = "EditAnswer",
  AdminPanel = "AdminPanel",
}

export interface IEvaForumState {
  questions: IQuestion[];
  selectedQuestion: IQuestion | undefined;
  answers: IAnswer[];
  tags: ITag[];
  currentView: ViewType;
  loading: boolean;
  error: string | undefined;
  searchTerm: string;
  filterBy: string;
  editingAnswer: IAnswer | undefined;
}

export default class EvaForum extends React.Component<
  IEvaForumProps,
  IEvaForumState
> {
  private forumService: ForumService;

  constructor(props: IEvaForumProps) {
    super(props);

    this.state = {
      questions: [],
      selectedQuestion: undefined,
      answers: [],
      tags: [],
      currentView: ViewType.QuestionsList,
      loading: false,
      error: undefined,
      searchTerm: "",
      filterBy: "mostRecent",
      editingAnswer: undefined,
    };

    this.forumService = new ForumService(this.props.context);
  }

  public componentDidMount(): void {
    this.loadQuestions().catch((err) =>
      console.error("Failed to load questions:", err),
    );
    this.loadTags().catch((err) => console.error("Failed to load tags:", err));
  }

  private async loadQuestions(): Promise<void> {
    this.setState({ loading: true, error: undefined });
    try {
      const questions = await this.forumService.getQuestions(
        undefined,
        this.state.filterBy,
      );

      // Load answer counts for each question
      const questionsWithCounts = await Promise.all(
        questions.map(async (question) => {
          const answers = await this.forumService.getAnswersByQuestionId(
            question.Id,
          );
          return { ...question, AnswerCount: answers.length };
        }),
      );

      this.setState({ questions: questionsWithCounts, loading: false });
    } catch (error) {
      console.error("Error loading questions:", error);
      this.setState({
        error:
          "Failed to load questions. Please make sure the SharePoint lists are created.",
        loading: false,
      });
    }
  }

  private async loadTags(): Promise<void> {
    try {
      const tags = await this.forumService.getTags();
      this.setState({ tags });
    } catch (error) {
      console.error("Error loading tags:", error);
    }
  }

  private async loadQuestionDetail(questionId: number): Promise<void> {
    this.setState({ loading: true, error: undefined });
    try {
      const question = await this.forumService.getQuestionById(questionId);
      const answers =
        await this.forumService.getAnswersByQuestionId(questionId);

      this.setState({
        selectedQuestion: question,
        answers,
        currentView: ViewType.QuestionDetail,
        loading: false,
      });
    } catch (error) {
      console.error("Error loading question detail:", error);
      this.setState({
        error: "Failed to load question details.",
        loading: false,
      });
    }
  }

  private handleQuestionClick = (questionId: number): void => {
    this.loadQuestionDetail(questionId).catch((err) =>
      console.error("Failed to load question detail:", err),
    );
  };

  private handleAskQuestion = (): void => {
    this.setState({ currentView: ViewType.AskQuestion });
  };

  private handleSubmitQuestion = async (
    title: string,
    description: string,
    tags: string[],
    category: string,
  ): Promise<void> => {
    this.setState({ loading: true });
    try {
      await this.forumService.createQuestion(
        title,
        description,
        tags,
        category,
      );
      await this.loadQuestions();
      this.setState({ currentView: ViewType.QuestionsList, loading: false });
    } catch (error) {
      console.error("Error creating question:", error);
      this.setState({
        error: "Failed to create question.",
        loading: false,
      });
    }
  };

  private handleAddAnswer = (): void => {
    this.setState({ currentView: ViewType.AddAnswer });
  };

  private handleEditQuestion = (): void => {
    this.setState({ currentView: ViewType.EditQuestion });
  };

  private handleUpdateQuestion = async (
    title: string,
    description: string,
    tags: string[],
    category: string,
  ): Promise<void> => {
    if (!this.state.selectedQuestion) return;

    this.setState({ loading: true });
    try {
      await this.forumService.updateQuestion(
        this.state.selectedQuestion.Id,
        title,
        description,
        tags,
        category,
      );
      await this.loadQuestionDetail(this.state.selectedQuestion.Id);
      await this.loadQuestions();
      this.setState({ currentView: ViewType.QuestionDetail, loading: false });
    } catch (error) {
      console.error("Error updating question:", error);
      this.setState({
        error: "Failed to update question.",
        loading: false,
      });
    }
  };

  private handleEditAnswer = (answer: IAnswer): void => {
    this.setState({ editingAnswer: answer, currentView: ViewType.EditAnswer });
  };

  private handleUpdateAnswer = async (answerText: string): Promise<void> => {
    if (!this.state.selectedQuestion || !this.state.editingAnswer) return;

    this.setState({ loading: true });
    try {
      await this.forumService.updateAnswer(
        this.state.editingAnswer.Id,
        answerText,
      );
      await this.loadQuestionDetail(this.state.selectedQuestion.Id);
      this.setState({
        currentView: ViewType.QuestionDetail,
        editingAnswer: undefined,
        loading: false,
      });
    } catch (error) {
      console.error("Error updating answer:", error);
      this.setState({
        error: "Failed to update answer.",
        loading: false,
      });
    }
  };

  private handleSubmitAnswer = async (answerText: string): Promise<void> => {
    if (!this.state.selectedQuestion) return;

    this.setState({ loading: true });
    try {
      await this.forumService.createAnswer(
        this.state.selectedQuestion.Id,
        answerText,
      );
      await this.loadQuestionDetail(this.state.selectedQuestion.Id);
    } catch (error) {
      console.error("Error creating answer:", error);
      this.setState({
        error: "Failed to create answer.",
        loading: false,
      });
    }
  };

  private handleDeleteQuestion = async (): Promise<void> => {
    if (!this.state.selectedQuestion) return;

    const confirmed = window.confirm(
      "Are you sure you want to delete this question? This will also remove its answers.",
    );
    if (!confirmed) return;

    this.setState({ loading: true });
    try {
      await this.forumService.deleteQuestion(this.state.selectedQuestion.Id);
      this.setState({
        currentView: ViewType.QuestionsList,
        selectedQuestion: undefined,
        answers: [],
        loading: false,
      });
      await this.loadQuestions();
    } catch (error) {
      console.error("Error deleting question:", error);
      this.setState({
        error: "Failed to delete question.",
        loading: false,
      });
    }
  };

  private handleDeleteAnswer = async (answerId: number): Promise<void> => {
    if (!this.state.selectedQuestion) return;

    const confirmed = window.confirm(
      "Are you sure you want to delete this answer?",
    );
    if (!confirmed) return;

    this.setState({ loading: true });
    try {
      await this.forumService.deleteAnswer(answerId);
      await this.loadQuestionDetail(this.state.selectedQuestion.Id);
    } catch (error) {
      console.error("Error deleting answer:", error);
      this.setState({
        error: "Failed to delete answer.",
        loading: false,
      });
    }
  };

  private handleVoteQuestion = async (
    questionId: number,
    currentVotes: number,
  ): Promise<void> => {
    try {
      await this.forumService.updateQuestionVote(questionId, currentVotes + 1);
      if (this.state.selectedQuestion?.Id === questionId) {
        await this.loadQuestionDetail(questionId);
      }
      await this.loadQuestions();
    } catch (error) {
      console.error("Error voting question:", error);
    }
  };

  private handleVoteAnswer = async (
    answerId: number,
    currentVotes: number,
  ): Promise<void> => {
    try {
      await this.forumService.updateAnswerVote(answerId, currentVotes + 1);
      if (this.state.selectedQuestion) {
        await this.loadQuestionDetail(this.state.selectedQuestion.Id);
      }
    } catch (error) {
      console.error("Error voting answer:", error);
    }
  };

  private handleSearch = async (searchTerm: string): Promise<void> => {
    this.setState({ searchTerm, loading: true });
    try {
      const questions = searchTerm
        ? await this.forumService.searchQuestions(searchTerm)
        : await this.forumService.getQuestions();
      this.setState({ questions, loading: false });
    } catch (error) {
      console.error("Error searching questions:", error);
      this.setState({ loading: false });
    }
  };

  private handleFilterChange = async (filter: string): Promise<void> => {
    this.setState({ filterBy: filter, loading: true });
    try {
      const questions = await this.forumService.getQuestions(undefined, filter);
      this.setState({ questions, loading: false });
    } catch (error) {
      console.error("Error filtering questions:", error);
      this.setState({ loading: false });
    }
  };

  private handleBackToList = (): void => {
    this.setState({
      currentView: ViewType.QuestionsList,
      selectedQuestion: undefined,
      answers: [],
      editingAnswer: undefined,
    });
    this.loadQuestions().catch((err) =>
      console.error("Failed to load questions:", err),
    );
  };

  private handleCancelForm = (): void => {
    if (
      (this.state.currentView === ViewType.AddAnswer ||
        this.state.currentView === ViewType.EditAnswer) &&
      this.state.selectedQuestion
    ) {
      this.setState({ currentView: ViewType.QuestionDetail, editingAnswer: undefined });
    } else if (this.state.currentView === ViewType.EditQuestion) {
      this.setState({ currentView: ViewType.QuestionDetail });
    } else {
      this.handleBackToList();
    }
  };

  private handleOpenAdminPanel = (): void => {
    this.setState({ currentView: ViewType.AdminPanel });
  };

  private handleAddTag = async (tagName: string): Promise<void> => {
    try {
      await this.forumService.createTag(tagName);
      await this.loadTags();
    } catch (error) {
      console.error("Error adding tag:", error);
    }
  };

  private handleDeleteTag = async (tagId: number): Promise<void> => {
    try {
      await this.forumService.deleteTag(tagId);
      await this.loadTags();
    } catch (error) {
      console.error("Error deleting tag:", error);
    }
  };

  private getCommandBarItems = (): ICommandBarItemProps[] => {
    const items: ICommandBarItemProps[] = [];

    if (this.state.currentView === ViewType.QuestionsList) {
      items.push({
        key: "admin",
        text: "Admin",
        iconProps: { iconName: "Admin" },
        onClick: this.handleOpenAdminPanel,
      });
    }

    return items;
  };

  public render(): React.ReactElement<IEvaForumProps> {
    const { hasTeamsContext } = this.props;
    const {
      currentView,
      questions,
      selectedQuestion,
      answers,
      tags,
      loading,
      error,
    } = this.state;

    return (
      <section
        className={`${styles.evaForum} ${hasTeamsContext ? styles.teams : ""}`}
      >
        {this.state.currentView === ViewType.QuestionsList && (
          <CommandBar
            items={this.getCommandBarItems()}
            className={styles.commandBar}
          />
        )}

        {error && (
          <MessageBar
            messageBarType={MessageBarType.error}
            onDismiss={() => this.setState({ error: undefined })}
          >
            {error}
          </MessageBar>
        )}

        <div className={styles.container}>
          {currentView === ViewType.QuestionsList && (
            <QuestionsList
              questions={questions}
              onQuestionClick={this.handleQuestionClick}
              onAskQuestion={this.handleAskQuestion}
              onSearch={this.handleSearch}
              onFilterChange={this.handleFilterChange}
              loading={loading}
            />
          )}

          {currentView === ViewType.QuestionDetail && selectedQuestion && (
            <QuestionDetail
              question={selectedQuestion}
              answers={answers}
              onBack={this.handleBackToList}
              onAddAnswer={this.handleAddAnswer}
              onVoteQuestion={this.handleVoteQuestion}
              onVoteAnswer={this.handleVoteAnswer}
              onEditQuestion={this.handleEditQuestion}
              onDeleteQuestion={this.handleDeleteQuestion}
              onEditAnswer={this.handleEditAnswer}
              onDeleteAnswer={this.handleDeleteAnswer}
              currentUserEmail={this.props.context.pageContext.user.email}
            />
          )}

          {currentView === ViewType.AskQuestion && (
            <AskQuestionForm
              availableTags={tags}
              onSubmit={this.handleSubmitQuestion}
              onCancel={this.handleCancelForm}
            />
          )}

          {currentView === ViewType.AddAnswer && selectedQuestion && (
            <AddAnswerForm
              questionTitle={selectedQuestion.Title}
              onSubmit={this.handleSubmitAnswer}
              onCancel={this.handleCancelForm}
            />
          )}

          {currentView === ViewType.EditQuestion && selectedQuestion && (
            <AskQuestionForm
              availableTags={tags}
              onSubmit={this.handleUpdateQuestion}
              onCancel={this.handleCancelForm}
              initialTitle={selectedQuestion.Title}
              initialDescription={selectedQuestion.Description}
              initialTags={selectedQuestion.Tags}
              initialCategory={selectedQuestion.Category}
              headerText="Edit Question"
              submitLabel="Update Question"
              infoMessage="Update your question details and save changes."
            />
          )}

          {currentView === ViewType.EditAnswer && selectedQuestion && this.state.editingAnswer && (
            <AddAnswerForm
              questionTitle={selectedQuestion.Title}
              onSubmit={this.handleUpdateAnswer}
              onCancel={this.handleCancelForm}
              initialAnswerText={this.state.editingAnswer.AnswerText}
              headerText="Edit Answer"
              submitLabel="Update Answer"
              infoMessage="Update your answer and save changes."
            />
          )}

          {currentView === ViewType.AdminPanel && (
            <AdminPanel
              tags={tags}
              onAddTag={this.handleAddTag}
              onDeleteTag={this.handleDeleteTag}
              onBack={this.handleBackToList}
              isAdmin={true}
            />
          )}
        </div>
      </section>
    );
  }
}
