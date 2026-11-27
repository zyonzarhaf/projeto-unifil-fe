export type CommentId = string | number;

export type CommentItem = {
  id: CommentId;
  parentId: CommentId | null;
  author: string;
  content: string;
  timestamp: string;
  deleted?: boolean | undefined;
  canEdit?: boolean | undefined;
  canDelete?: boolean | undefined;
};

export type CommentEditorLabels = {
  placeholder: string;
  submit: string;
  cancel: string;
};

export type CommentThreadLabels = {
  empty: string;
  deleted: string;
  reply: string;
  edit: string;
  delete: string;
  save: string;
  form: CommentEditorLabels;
  deleteConfirm: {
    title: string;
    message: string;
    confirm: string;
    cancel: string;
  };
};
