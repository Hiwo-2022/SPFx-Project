import * as React from "react";
import { ITag } from "../models";
import styles from "./EvaForum.module.scss";
import {
  Stack,
  TextField,
  PrimaryButton,
  DefaultButton,
  IconButton,
  Text,
  MessageBar,
  MessageBarType,
  Dialog,
  DialogType,
  DialogFooter,
} from "@fluentui/react";

export interface IAdminPanelProps {
  tags: ITag[];
  onAddTag: (tagName: string) => void;
  onDeleteTag: (tagId: number) => void;
  onBack: () => void;
  isAdmin: boolean;
}

export const AdminPanel: React.FC<IAdminPanelProps> = (props) => {
  const { tags, onAddTag, onDeleteTag, onBack, isAdmin } = props;

  const [newTagName, setNewTagName] = React.useState<string>("");
  const [error, setError] = React.useState<string>("");
  const [deleteDialogVisible, setDeleteDialogVisible] =
    React.useState<boolean>(false);
  const [tagToDelete, setTagToDelete] = React.useState<number | null>(null);

  if (!isAdmin) {
    return (
      <div className={styles.adminPanel}>
        <Stack tokens={{ childrenGap: 20 }}>
          <DefaultButton text="← Back" onClick={onBack} />
          <MessageBar messageBarType={MessageBarType.error}>
            You do not have permission to access this page.
          </MessageBar>
        </Stack>
      </div>
    );
  }

  const handleAddTag = (): void => {
    if (!newTagName.trim()) {
      setError("Tag name is required");
      return;
    }

    if (
      tags.some((tag) => tag.TagName.toLowerCase() === newTagName.toLowerCase())
    ) {
      setError("Tag already exists");
      return;
    }

    onAddTag(newTagName);
    setNewTagName("");
    setError("");
  };

  const handleDeleteClick = (tagId: number): void => {
    setTagToDelete(tagId);
    setDeleteDialogVisible(true);
  };

  const confirmDelete = (): void => {
    if (tagToDelete !== null) {
      onDeleteTag(tagToDelete);
      setDeleteDialogVisible(false);
      setTagToDelete(null);
    }
  };

  return (
    <div className={styles.adminPanel}>
      <Stack tokens={{ childrenGap: 30 }}>
        <DefaultButton text="← Back" onClick={onBack} />

        <Text variant="xxLarge" className={styles.pageTitle}>
          Admin Panel
        </Text>

        <MessageBar messageBarType={MessageBarType.info}>
          Manage tags and categories for the forum. Tags help users categorize
          and find questions.
        </MessageBar>

        {/* Add Tag Section */}
        <Stack tokens={{ childrenGap: 15 }}>
          <Text variant="xLarge">Add New Tag</Text>
          <Stack horizontal tokens={{ childrenGap: 10 }} verticalAlign="end">
            <TextField
              placeholder="Enter tag name"
              value={newTagName}
              onChange={(_, newValue) => setNewTagName(newValue || "")}
              errorMessage={error}
              styles={{ root: { width: 300 } }}
            />
            <PrimaryButton text="Add Tag" onClick={handleAddTag} />
          </Stack>
        </Stack>

        {/* Existing Tags Section */}
        <Stack tokens={{ childrenGap: 15 }}>
          <Text variant="xLarge">Existing Tags ({tags.length})</Text>

          {tags.length === 0 ? (
            <Text>No tags available. Add some tags to get started.</Text>
          ) : (
            <div className={styles.tagsGrid}>
              {tags.map((tag) => (
                <div key={tag.Id} className={styles.tagItem}>
                  <Stack
                    horizontal
                    horizontalAlign="space-between"
                    verticalAlign="center"
                  >
                    <Text className={styles.tagName}>#{tag.TagName}</Text>
                    <IconButton
                      iconProps={{ iconName: "Delete" }}
                      title="Delete tag"
                      onClick={() => handleDeleteClick(tag.Id)}
                      className={styles.deleteButton}
                    />
                  </Stack>
                </div>
              ))}
            </div>
          )}
        </Stack>

        {/* Delete Confirmation Dialog */}
        <Dialog
          hidden={!deleteDialogVisible}
          onDismiss={() => setDeleteDialogVisible(false)}
          dialogContentProps={{
            type: DialogType.normal,
            title: "Delete Tag",
            subText:
              "Are you sure you want to delete this tag? This action cannot be undone.",
          }}
        >
          <DialogFooter>
            <PrimaryButton onClick={confirmDelete} text="Delete" />
            <DefaultButton
              onClick={() => setDeleteDialogVisible(false)}
              text="Cancel"
            />
          </DialogFooter>
        </Dialog>
      </Stack>
    </div>
  );
};
