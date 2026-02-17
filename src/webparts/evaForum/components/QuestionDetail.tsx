import * as React from 'react';
import { IQuestion, IAnswer } from '../models';
import styles from './EvaForum.module.scss';
import {
  Stack,
  Text,
  PrimaryButton,
  DefaultButton,
  IconButton,
  Separator
} from '@fluentui/react';

export interface IQuestionDetailProps {
  question: IQuestion;
  answers: IAnswer[];
  onBack: () => void;
  onAddAnswer: () => void;
  onVoteQuestion: (questionId: number, currentVotes: number) => void;
  onVoteAnswer: (answerId: number, currentVotes: number) => void;
  onEditQuestion: () => void;
  onDeleteQuestion: () => void;
  onEditAnswer: (answer: IAnswer) => void;
  onDeleteAnswer: (answerId: number) => void;
  currentUserEmail: string;
}

export const QuestionDetail: React.FC<IQuestionDetailProps> = (props) => {
  const {
    question,
    answers,
    onBack,
    onAddAnswer,
    onVoteQuestion,
    onVoteAnswer,
    onEditQuestion,
    onDeleteQuestion,
    onEditAnswer,
    onDeleteAnswer,
    currentUserEmail
  } = props;

  const isQuestionOwner =
    question.CreatedBy?.Email &&
    question.CreatedBy.Email.toLowerCase() === currentUserEmail.toLowerCase();

  const formatDate = (date: Date): string => {
    return date.toLocaleString();
  };

  return (
    <div className={styles.questionDetail}>
      <Stack tokens={{ childrenGap: 20 }}>
        {/* Back Button */}
        <DefaultButton text="← Back to Questions" onClick={onBack} />

        {/* Question Section */}
        <div className={styles.questionCard}>
          <Stack tokens={{ childrenGap: 15 }}>
            <Stack horizontal horizontalAlign="space-between" verticalAlign="start">
              <Stack tokens={{ childrenGap: 10 }} className={styles.questionContent}>
                <Text variant="xxLarge" className={styles.questionTitle}>
                  {question.Title}
                </Text>
                
                <Stack horizontal tokens={{ childrenGap: 8 }}>
                  {question.Category && (
                    <div className={styles.categoryBadge}>
                      <Text>{question.Category}</Text>
                    </div>
                  )}
                  {question.Tags?.map((tag, index) => (
                    <div key={index} className={styles.tag}>
                      <Text>#{tag}</Text>
                    </div>
                  ))}
                </Stack>

                <Text className={styles.questionDescription}>
                  {question.Description}
                </Text>

                <Text variant="small" className={styles.metadata}>
                  Asked by {question.CreatedBy.Title} on {formatDate(question.Created)}
                </Text>
              </Stack>

              <Stack tokens={{ childrenGap: 8 }} horizontalAlign="end">
                {isQuestionOwner && (
                  <Stack horizontal tokens={{ childrenGap: 8 }} className={styles.actionButtons}>
                    <DefaultButton text="Edit" onClick={onEditQuestion} />
                    <DefaultButton text="Delete" onClick={onDeleteQuestion} />
                  </Stack>
                )}
                <Stack horizontalAlign="center" className={styles.voteSection}>
                  <IconButton
                    iconProps={{ iconName: 'LikeSolid' }}
                    title="Upvote"
                    onClick={() => onVoteQuestion(question.Id, question.Votes)}
                  />
                  <Text variant="xLarge" className={styles.voteCount}>
                    {question.Votes}
                  </Text>
                </Stack>
              </Stack>
            </Stack>
          </Stack>
        </div>

        <Separator />

        {/* Answers Section */}
        <Stack tokens={{ childrenGap: 15 }}>
          <Stack horizontal horizontalAlign="space-between" verticalAlign="center">
            <Text variant="xLarge">
              {answers.length} {answers.length === 1 ? 'Answer' : 'Answers'}
            </Text>
            <PrimaryButton text="Add Answer" onClick={onAddAnswer} />
          </Stack>

          {answers.length === 0 ? (
            <div className={styles.noAnswers}>
              <Text variant="large">No answers yet. Be the first to answer!</Text>
            </div>
          ) : (
            <Stack tokens={{ childrenGap: 15 }}>
              {answers.map((answer) => {
                const isAnswerOwner =
                  answer.CreatedBy?.Email &&
                  answer.CreatedBy.Email.toLowerCase() === currentUserEmail.toLowerCase();

                return (
                  <div key={answer.Id} className={styles.answerCard}>
                    <Stack horizontal tokens={{ childrenGap: 15 }}>
                      <Stack horizontalAlign="center" className={styles.voteSection}>
                        <IconButton
                          iconProps={{ iconName: 'LikeSolid' }}
                          title="Upvote"
                          onClick={() => onVoteAnswer(answer.Id, answer.Votes)}
                        />
                        <Text variant="large" className={styles.voteCount}>
                          {answer.Votes}
                        </Text>
                      </Stack>

                      <Stack tokens={{ childrenGap: 10 }} className={styles.answerContent}>
                        <Text className={styles.answerText}>
                          {answer.AnswerText}
                        </Text>
                        {isAnswerOwner && (
                          <Stack horizontal tokens={{ childrenGap: 8 }} className={styles.actionButtons}>
                            <DefaultButton text="Edit" onClick={() => onEditAnswer(answer)} />
                            <DefaultButton text="Delete" onClick={() => onDeleteAnswer(answer.Id)} />
                          </Stack>
                        )}
                        <Text variant="small" className={styles.metadata}>
                          Answered by {answer.CreatedBy.Title} on {formatDate(answer.Created)}
                        </Text>
                      </Stack>
                    </Stack>
                  </div>
                );
              })}
            </Stack>
          )}
        </Stack>
      </Stack>
    </div>
  );
};
