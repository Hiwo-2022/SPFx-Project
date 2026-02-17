import * as React from 'react';
import { ITag } from '../models';
import styles from './EvaForum.module.scss';
import {
  Stack,
  TextField,
  PrimaryButton,
  DefaultButton,
  Dropdown,
  IDropdownOption,
  Text,
  MessageBar,
  MessageBarType
} from '@fluentui/react';

export interface IAskQuestionFormProps {
  availableTags: ITag[];
  onSubmit: (title: string, description: string, tags: string[], category: string) => void;
  onCancel: () => void;
  initialTitle?: string;
  initialDescription?: string;
  initialTags?: string[];
  initialCategory?: string;
  headerText?: string;
  submitLabel?: string;
  infoMessage?: string;
}

const categoryOptions: IDropdownOption[] = [
  { key: 'JavaScript', text: 'JavaScript' },
  { key: 'Python', text: 'Python' },
  { key: 'Java', text: 'Java' },
  { key: 'C#', text: 'C#' },
  { key: 'React', text: 'React' },
  { key: 'Angular', text: 'Angular' },
  { key: 'Node.js', text: 'Node.js' },
  { key: 'Database', text: 'Database' },
  { key: 'Cloud', text: 'Cloud' },
  { key: 'DevOps', text: 'DevOps' },
  { key: 'Other', text: 'Other' }
];

const defaultTagOptions: IDropdownOption[] = [
  { key: 'JavaScript', text: 'JavaScript' },
  { key: 'TypeScript', text: 'TypeScript' },
  { key: 'React', text: 'React' },
  { key: 'Angular', text: 'Angular' },
  { key: 'Vue', text: 'Vue' },
  { key: 'Node.js', text: 'Node.js' },
  { key: 'Python', text: 'Python' },
  { key: 'Java', text: 'Java' },
  { key: 'C#', text: 'C#' },
  { key: 'Go', text: 'Go' },
  { key: 'PHP', text: 'PHP' },
  { key: 'Ruby', text: 'Ruby' },
  { key: 'SQL', text: 'SQL' },
  { key: 'NoSQL', text: 'NoSQL' },
  { key: 'MongoDB', text: 'MongoDB' },
  { key: 'PostgreSQL', text: 'PostgreSQL' },
  { key: 'Azure', text: 'Azure' },
  { key: 'AWS', text: 'AWS' },
  { key: 'Cloud', text: 'Cloud' },
  { key: 'DevOps', text: 'DevOps' },
  { key: 'Docker', text: 'Docker' },
  { key: 'Kubernetes', text: 'Kubernetes' },
  { key: 'Git', text: 'Git' },
  { key: 'CI/CD', text: 'CI/CD' },
  { key: 'SPFx', text: 'SPFx' },
  { key: 'SharePoint', text: 'SharePoint' },
  { key: 'Microsoft 365', text: 'Microsoft 365' },
  { key: 'REST API', text: 'REST API' },
  { key: 'GraphQL', text: 'GraphQL' },
  { key: 'HTML', text: 'HTML' },
  { key: 'CSS', text: 'CSS' },
  { key: 'SASS', text: 'SASS' },
  { key: 'Webpack', text: 'Webpack' },
  { key: 'Testing', text: 'Testing' }
];

export const AskQuestionForm: React.FC<IAskQuestionFormProps> = (props) => {
  const {
    availableTags,
    onSubmit,
    onCancel,
    initialTitle,
    initialDescription,
    initialTags,
    initialCategory,
    headerText,
    submitLabel,
    infoMessage
  } = props;
  
  const [title, setTitle] = React.useState<string>(initialTitle || '');
  const [description, setDescription] = React.useState<string>(initialDescription || '');
  const [selectedTags, setSelectedTags] = React.useState<string[]>(initialTags || []);
  const [selectedCategory, setSelectedCategory] = React.useState<string>(initialCategory || '');
  const [errors, setErrors] = React.useState<{ [key: string]: string }>({});

  React.useEffect(() => {
    setTitle(initialTitle || '');
    setDescription(initialDescription || '');
    setSelectedTags(initialTags || []);
    setSelectedCategory(initialCategory || '');
  }, [initialTitle, initialDescription, initialTags, initialCategory]);

  // Combine available tags from SharePoint with default tags, removing duplicates
  const allTags = [...defaultTagOptions];
  availableTags.forEach(tag => {
    if (!allTags.some(t => t.key === tag.TagName)) {
      allTags.push({ key: tag.TagName, text: tag.TagName });
    }
  });
  
  const tagOptions: IDropdownOption[] = allTags.sort((a, b) => 
    a.text.localeCompare(b.text)
  );

  const validate = (): boolean => {
    const newErrors: { [key: string]: string } = {};

    if (!title.trim()) {
      newErrors.title = 'Title is required';
    } else if (title.length < 10) {
      newErrors.title = 'Title must be at least 10 characters';
    }

    if (!description.trim()) {
      newErrors.description = 'Description is required';
    } else if (description.length < 20) {
      newErrors.description = 'Description must be at least 20 characters';
    }

    if (!selectedCategory) {
      newErrors.category = 'Please select a category';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (): void => {
    if (validate()) {
      onSubmit(title, description, selectedTags, selectedCategory);
    }
  };

  return (
    <div className={styles.askQuestionForm}>
      <Stack tokens={{ childrenGap: 20 }}>
        <DefaultButton text="← Back" onClick={onCancel} />

        <Text variant="xxLarge" className={styles.pageTitle}>
          {headerText || 'Ask a Question'}
        </Text>

        <MessageBar messageBarType={MessageBarType.info}>
          {infoMessage || "Be specific and imagine you're asking a question to another person. Include all the information someone would need to answer your question."}
        </MessageBar>

        <TextField
          label="Title"
          placeholder="e.g., How do I create a custom SPFx web part?"
          value={title}
          onChange={(_, newValue) => setTitle(newValue || '')}
          errorMessage={errors.title}
          required
        />

        <TextField
          label="Description"
          placeholder="Include all the details someone would need to understand and answer your question..."
          multiline
          rows={8}
          value={description}
          onChange={(_, newValue) => setDescription(newValue || '')}
          errorMessage={errors.description}
          required
        />

        <Dropdown
          label="Category"
          placeholder="Select a category"
          options={categoryOptions}
          selectedKey={selectedCategory}
          onChange={(_, option) => setSelectedCategory(option?.key as string)}
          errorMessage={errors.category}
          required
        />

        <Dropdown
          label="Tags"
          placeholder="Select relevant tags (optional)"
          multiSelect
          options={tagOptions}
          selectedKeys={selectedTags}
          onChange={(_, option) => {
            if (option) {
              setSelectedTags(
                option.selected
                  ? [...selectedTags, option.key as string]
                  : selectedTags.filter(key => key !== option.key)
              );
            }
          }}
          errorMessage={errors.tags}
        />

        <Stack horizontal tokens={{ childrenGap: 10 }}>
          <PrimaryButton text={submitLabel || 'Post Question'} onClick={handleSubmit} />
          <DefaultButton text="Cancel" onClick={onCancel} />
        </Stack>
      </Stack>
    </div>
  );
};
