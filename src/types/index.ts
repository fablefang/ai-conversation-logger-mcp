// 参数类型现在在 validation/schemas.ts 中定义

export interface DateRange {
  start?: string;
  end?: string;
}

export interface ConversationEntry {
  timestamp: string;
  project: string;
  platform: string;
  userRequest: string;        // 用户原始需求 + 上传文件说明
  aiTodoList: string[];       // AI的执行计划清单
  aiSummary: string;          // AI的操作总结
  fileOperations: string[];   // 文件操作总结
  title?: string;             // 对话标题
  tags: string[];
  id: string;
}

export interface ProjectStats {
  name: string;
  totalConversations: number;
  lastActivity: string;
  platforms: string[];
  tags: string[];
}

export interface ProjectConfig {
  name: string;
  description?: string;
  defaultTags?: string[];
  autoTagging?: boolean;
  exportSettings?: {
    includeCode: boolean;
    includeActions: boolean;
  };
}