import * as React from "react";
import styles from "./EvaForum.module.scss";
import {
  Stack,
  TextField,
  PrimaryButton,
  DefaultButton,
  Text,
  MessageBar,
  MessageBarType,
} from "@fluentui/react";

export interface IAddAnswerFormProps {
  questionTitle: string;
  onSubmit: (answerText: string) => void;
  onCancel: () => void;
  initialAnswerText?: string;
  headerText?: string;
  submitLabel?: string;
  infoMessage?: string;
}

export const AddAnswerForm: React.FC<IAddAnswerFormProps> = (props) => {
  const {
    questionTitle,
    onSubmit,
    onCancel,
    initialAnswerText,
    headerText,
    submitLabel,
    infoMessage
  } = props;

  const [answerText, setAnswerText] = React.useState<string>(initialAnswerText || "");
  const [error, setError] = React.useState<string>("");

  React.useEffect(() => {
    setAnswerText(initialAnswerText || "");
  }, [initialAnswerText]);

  const validate = (): boolean => {
    if (!answerText.trim()) {
      setError("Answer text is required");
      return false;
    }

    if (answerText.length < 20) {
      setError("Answer must be at least 20 characters");
      return false;
    }

    setError("");
    return true;
  };

  const handleSubmit = (): void => {
    if (validate()) {
      onSubmit(answerText);
      setAnswerText("");
    }
  };

  return (
    <div className={styles.addAnswerForm}>
      <Stack tokens={{ childrenGap: 20 }}>
        <DefaultButton text="← Cancel" onClick={onCancel} />

        <Text variant="xLarge" className={styles.pageTitle}>
          {headerText || 'Add Your Answer'}
        </Text>

        <div className={styles.questionReference}>
          <Text variant="medium" className={styles.label}>
            Question:
          </Text>
          <Text variant="large">{questionTitle}</Text>
        </div>

        <MessageBar messageBarType={MessageBarType.info}>
          {infoMessage || 'Please provide a clear and detailed answer. Include code examples if relevant, and explain your reasoning.'}
        </MessageBar>

        <TextField
          label="Your Answer"
          placeholder="Write your answer here..."
          multiline
          rows={10}
          value={answerText}
          onChange={(_, newValue) => setAnswerText(newValue || "")}
          errorMessage={error}
          required
        />

        <Stack horizontal tokens={{ childrenGap: 10 }}>
          <PrimaryButton text={submitLabel || 'Post Answer'} onClick={handleSubmit} />
          <DefaultButton text="Cancel" onClick={onCancel} />
        </Stack>
      </Stack>
    </div>
  );
};
