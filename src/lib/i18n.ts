export const ui = {
  nav: {
    profile: { en: 'Profile', zh: '学术主页' },
    publications: { en: 'Publications', zh: '论文成果' },
    blog: { en: 'Blog', zh: '博客' },
  },
  sections: {
    about: { en: 'About', zh: '个人简介' },
    interests: { en: 'Research Interests', zh: '研究方向' },
    news: { en: 'News', zh: '最新动态' },
    publications: { en: 'Publications', zh: '论文发表' },
    preprints: { en: 'Preprints & Under Review', zh: '预印本与在投' },
    honors: { en: 'Honors & Awards', zh: '荣誉奖项' },
    services: { en: 'Academic Services', zh: '学术服务' },
    conferenceReviewer: { en: 'Conference Reviewer', zh: '会议审稿人' },
    journalReviewer: { en: 'Journal Reviewer', zh: '期刊审稿人' },
    education: { en: 'Education', zh: '教育背景' },
    experience: { en: 'Experience', zh: '工作与访问经历' },
    recentPosts: { en: 'Recent Posts', zh: '近期博客' },
  },
  actions: {
    showAllNews: { en: 'Show all', zh: '展开全部' },
    showLessNews: { en: 'Show less', zh: '收起' },
    allPosts: { en: 'View all posts', zh: '查看全部文章' },
    backToBlog: { en: 'Back to Blog', zh: '返回博客列表' },
    copyWechat: { en: 'Copy WeChat ID', zh: '复制微信号' },
    copied: { en: 'Copied', zh: '已复制' },
    copyCode: { en: 'Copy', zh: '复制' },
    allFilter: { en: 'All', zh: '全部' },
    publishedFilter: { en: 'Published', zh: '已录用/发表' },
    preprintFilter: { en: 'Preprints', zh: '在投/预印本' },
    firstAuthorFilter: { en: 'First Author', zh: '第一作者' },
    onThisPage: { en: 'On this page', zh: '文章目录' },
    readMore: { en: 'Read', zh: '阅读' },
    noPosts: { en: 'No posts yet.', zh: '暂时还没有公开文章。' },
    searchPlaceholder: { en: 'Filter by title or tag...', zh: '按标题或标签筛选...' },
    langBadge: {
      zh: { en: '中文', zh: '中文' },
      en: { en: 'EN', zh: 'EN' },
    },
    switchTranslation: {
      en: 'Read English version',
      zh: '阅读中文版本',
    },
    writtenInZhNote: {
      en: 'This post is written in Chinese.',
      zh: '本文为中文写作。',
    },
    writtenInEnNote: {
      en: 'This post is written in English.',
      zh: '本文为英文写作。',
    },
  },
  blog: {
    title: { en: 'Blog', zh: '博客' },
    subtitle: {
      en: 'Notes on research, systems, AI tooling, and building in the open.',
      zh: '记录科研思考、系统工程、AI 工具实践与日常随笔。',
    },
    minRead: { en: 'min read', zh: '分钟阅读' },
    updatedOn: { en: 'Updated', zh: '更新于' },
    prevPost: { en: 'Previous', zh: '上一篇' },
    nextPost: { en: 'Next', zh: '下一篇' },
  },
} as const;

export function estimateReadingMinutes(markdownBody: string): number {
  const cleaned = markdownBody
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1');

  const cjkCount = (cleaned.match(/[\u4e00-\u9fff\u3400-\u4dbf]/g) || []).length;
  const latinWords = (
    cleaned
      .replace(/[\u4e00-\u9fff\u3400-\u4dbf]/g, ' ')
      .match(/[a-zA-Z0-9_-]+/g) || []
  ).length;

  const minutes = Math.ceil(cjkCount / 360 + latinWords / 220);
  return Math.max(1, minutes);
}

export function formatIsoDate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}
