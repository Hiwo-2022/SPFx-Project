import * as React from 'react';
import { IQuestion } from '../models';
import styles from './EvaForum.module.scss';
import {
  SearchBox,
  Stack,
  PrimaryButton,
  Dropdown,
  IDropdownOption,
  Text,
  Spinner,
  SpinnerSize
} from '@fluentui/react';

export interface IQuestionsListProps {
  questions: IQuestion[];
  onQuestionClick: (questionId: number) => void;
  onAskQuestion: () => void;
  onSearch: (searchTerm: string) => void;
  onFilterChange: (filter: string) => void;
  loading?: boolean;
}

const sortOptions: IDropdownOption[] = [
  { key: 'mostRecent', text: 'Most Recent' },
  { key: 'mostAnswered', text: 'Most Answered' },
  { key: 'mostVoted', text: 'Most Voted' }
];

export const QuestionsList: React.FC<IQuestionsListProps> = (props) => {
  const { questions, onQuestionClick, onAskQuestion, onSearch, onFilterChange, loading } = props;

  const formatDate = (date: Date): string => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    
    if (days === 0) return 'Today';
    if (days === 1) return 'Yesterday';
    if (days < 7) return `${days} days ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className={styles.questionsList}>
      <Stack tokens={{ childrenGap: 20 }}>
        {/* Header */}
        <Stack horizontal horizontalAlign="space-between" verticalAlign="center">
          <Text variant="xxLarge" className={styles.pageTitle}>
            Tech Community Q&A
          </Text>
          <PrimaryButton text="Ask Question" onClick={onAskQuestion} />
        </Stack>

        {/* Search and Filter */}
        <Stack horizontal tokens={{ childrenGap: 15 }}>
          <SearchBox
            placeholder="Search questions..."
            onSearch={onSearch}
            onChange={(_, newValue) => onSearch(newValue || '')}
            className={styles.searchBox}
          />
          <Dropdown
            placeholder="Sort by"
            options={sortOptions}
            onChange={(_, option) => onFilterChange(option?.key as string)}
            className={styles.filterDropdown}
          />
        </Stack>

        {/* Questions List */}
        {loading ? (
          <Stack horizontalAlign="center" tokens={{ padding: 40 }}>
            <Spinner size={SpinnerSize.large} label="Loading questions..." />
          </Stack>
        ) : questions.length === 0 ? (
          <Stack horizontalAlign="center" tokens={{ padding: 40 }}>
            <Text variant="large">No questions found. Be the first to ask!</Text>
          </Stack>
        ) : (
          <Stack tokens={{ childrenGap: 15 }}>
            {questions.map((question) => (
              <div
                key={question.Id}
                className={styles.questionCard}
                onClick={() => onQuestionClick(question.Id)}
              >
                <Stack tokens={{ childrenGap: 10 }}>
                  <Stack horizontal horizontalAlign="space-between">
                    <Text variant="xLarge" className={styles.questionTitle}>
                      {question.Title}
                    </Text>
                    <Stack horizontal tokens={{ childrenGap: 10 }}>
                      <div className={styles.voteBadge}>
                        <Text>👍 {question.Votes}</Text>
                      </div>
                      <div className={styles.answerBadge}>
                        <Text>💬 {question.AnswerCount || 0}</Text>
                      </div>
                    </Stack>
                  </Stack>

                  <Text className={styles.questionDescription}>
                    {question.Description.substring(0, 200)}
                    {question.Description.length > 200 ? '...' : ''}
                  </Text>

                  <Stack horizontal horizontalAlign="space-between" verticalAlign="center">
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
                    <Text variant="small" className={styles.metadata}>
                      Asked by {question.CreatedBy.Title} • {formatDate(question.Created)}
                    </Text>
                  </Stack>
                </Stack>
              </div>
            ))}
          </Stack>
        )}
      </Stack>
    </div>
  );
};
