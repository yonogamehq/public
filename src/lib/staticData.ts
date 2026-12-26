// No secureStorage import to avoid Vercel build errors when secureStorage is stripped

export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  link: string;
}

export interface GlobalSettings {
  site_title: string;
  seo_title?: string;
  seo_description?: string;
  meta_description: string;
  logo_url: string;
  favicon_url: string;
  helpline_whatsapp: string;
  helpline_telegram: string;
  support_email: string;
  disclaimer_text: string;
  disclaimer_heading?: string;
  ethics_discrimination_text: string;
  ethics_heading?: string;
  portal_heading?: string;
  important_notice_heading?: string;
  ticker_text: string;
  animations_enabled: boolean;
  seo_keywords?: string;
  about_content?: string;
  contact_content?: string;
  privacy_content?: string;
  terms_content?: string;
  responsibility_content?: string;
  report_removal_content?: string;
  important_notice?: string;
  categories: string[];
  category_metadata?: Record<string, { meta_title?: string; meta_description?: string; heading?: string; description?: string }>;
  banners: Banner[];
  last_updated?: string;
  secure_index_title?: string;
  secure_index_subtitle?: string;
  trending_searches?: string[];
  hero_title_text?: string;
  hero_title_color?: string;
  hero_title_style?: string;
  hero_title_animation?: string;
  hero_title_subtitle?: string;
  hero_title_visible?: boolean;
  ga_tracking_id?: string;
  quick_links?: Array<{ title: string; subtitle?: string; icon?: string; color?: string; url: string }>;
  social_links?: { facebook?: string; instagram?: string; twitter?: string; linkedin?: string; youtube?: string; };
  website_faqs?: Array<{ question: string; answer: string }>;
  developers?: Array<{ id?: string; name: string; role: string; bio?: string; image_url?: string; github?: string; twitter?: string; avatar_url?: string; social?: any }>;
  // Static Pages Custom SEO
  disclaimer_meta_title?: string;
  disclaimer_meta_description?: string;
  ethics_meta_title?: string;
  ethics_meta_description?: string;
  about_meta_title?: string;
  about_meta_description?: string;
  contact_meta_title?: string;
  contact_meta_description?: string;
  privacy_meta_title?: string;
  privacy_meta_description?: string;
  terms_meta_title?: string;
  terms_meta_description?: string;
  responsibility_meta_title?: string;
  responsibility_meta_description?: string;
  report_removal_meta_title?: string;
  report_removal_meta_description?: string;
  notice_meta_title?: string;
  notice_meta_description?: string;
  developers_meta_title?: string;
  developers_meta_description?: string;
  news_meta_title?: string;
  news_meta_description?: string;
  videos_meta_title?: string;
  videos_meta_description?: string;
  categories_meta_title?: string;
  categories_meta_description?: string;
  new_apps_meta_title?: string;
  new_apps_meta_description?: string;
}

export interface NewsItem {
  id: string;
  slug: string;
  title: string;
  logo_url: string;
  image_url?: string;
  description: string;
  ceo_name: string;
  ceo_description: string;
  seo_title: string;
  seo_description: string;
  seo_keywords?: string;
  category?: string;
  og_image_url?: string;
  canonical_url?: string;
  target_region?: string;
  content: string;
  published_at?: string;
  link: string;
  read_time?: string;
  author?: string;
  description_html?: string;
  date?: string;
  tags?: string[];
  related_app_id?: string;
  created_at?: string;
  updated_at?: string;
  is_breaking?: boolean;
  is_new?: boolean;
  is_pinned?: boolean;
  sync_to_public?: boolean;
  is_published?: boolean;
  is_draft?: boolean;
}

export interface AppConfig {
  id: string;
  name: string;
  slug: string;
  seo_title?: string;
  seo_description?: string;
  seo_keywords?: string;
  og_image_url?: string;
  canonical_url?: string;
  target_region?: string;
  category: string;
  is_coming_soon?: boolean;
  publish_date?: string;
  version: string;
  file_size: string;
  developer: string;
  icon_url: string;
  screenshots: string[];
  description_html: string;
  red_box_msg: string;
  yellow_box_msg: string;
  idea_box_msg: string;
  safety_status: 'Verified' | 'Caution' | 'Unsafe';
  serial_number?: number;
  is_featured?: boolean;
  is_new?: boolean;
  is_hot?: boolean;
  release_notes?: string;
  rating?: number;
  created_at?: string;
  custom_admin_box_html?: string;
  custom_admin_box_heading?: string;
  features_html?: string;
  faqs?: {question: string; answer: string}[];
  link_configured?: boolean;
  
  video_url?: string;
  is_top_chart?: boolean;
  top_chart_category?: string;
  has_secure_link?: boolean;
  sync_to_public?: boolean;
}

export interface Review {
  id: string;
  app_id: string;
  username: string;
  rating: number;
  comment: string;
  is_approved: boolean;
}

export interface VideoItem {
  id: string;
  slug: string;
  title: string;
  description: string;
  youtube_url: string;
  thumbnail_url?: string;
  image_url?: string;
  seo_title: string;
  meta_title?: string;
  seo_description: string;
  meta_description?: string;
  seo_keywords?: string;
  canonical_url?: string;
  og_image_url?: string;
  created_at: string;
  sync_to_public?: boolean;
  is_published?: boolean;
  is_draft?: boolean;
}

export const mockApps: any[] = [
  {
    "file_size": "Unknown",
    "faqs": [],
    "seo_description": "",
    "target_region": "",
    "updated_at": "2026-12-26T04:56:53.953Z",
    "screenshots": [],
    "category": "General",
    "meta_description": "",
    "idea_box_msg": "",
    "seo_keywords": "",
    "serial_number": 1,
    "publish_date": "",
    "reviews": 0,
    "description_html": "",
    "slug": "rulamin-its-done-bro",
    "is_coming_soon": false,
    "is_new": true,
    "features_html": "",
    "rating": 5,
    "safety_status": "Verified",
    "version": "1.0",
    "meta_title": "",
    "red_box_msg": "",
    "icon_url": "https://res.cloudinary.com/o3latewb/image/upload/v1798261008/raszsgpjk2ptxjpevxvl.png",
    "id": "uu898vfqk",
    "screenshots_json": "[]",
    "og_image_url": "",
    "review_count": 0,
    "video_url": "",
    "created_at": "2026-12-26T04:53:48.524Z",
    "is_hot": false,
    "name": "RULAMIN ITS DONE BRO 😘",
    "sync_to_public": true,
    "yellow_box_msg": "",
    "canonical_url": "/app/rulamin-its-done-bro",
    "seo_title": "",
    "custom_admin_box_html": "",
    "faqs_json": "[]",
    "custom_admin_box_heading": "",
    "release_notes": "",
    "developer": "Admin",
    "has_secure_link": false,
    "link_configured": false
  }
];

export const saveMockApps = (apps: any[]) => {
  try {
    localStorage.setItem('store_apps', JSON.stringify(apps));
  } catch (e) {
    console.warn('saveMockApps storage failed:', e);
  }
  mockApps.splice(0, mockApps.length, ...apps);
};

export const mockSettings: any = {
  "site_title": "YonoGameHQ",
  "meta_description": "",
  "logo_url": "https://res.cloudinary.com/o3latewb/image/upload/v1798268566/wic3dplv2nerpqlstvom.png",
  "favicon_url": "https://res.cloudinary.com/o3latewb/image/upload/v1798268566/wic3dplv2nerpqlstvom.png",
  "helpline_whatsapp": "",
  "helpline_telegram": "",
  "support_email": "",
  "disclaimer_text": "",
  "ethics_discrimination_text": "",
  "ticker_text": "",
  "animations_enabled": true,
  "categories": [],
  "category_metadata": {},
  "banners": [],
  "quick_links": [],
  "website_faqs": [],
  "developers": [],
  "report_removal_content": "",
  "about_meta_description": "",
  "hero_title_animation": "fade-in",
  "gemini_model": "gemini-2.5-flash",
  "terms_meta_description": "",
  "about_meta_title": "",
  "categories_meta_description": "",
  "privacy_meta_description": "",
  "contact_meta_title": "",
  "privacy_content": "",
  "developers_meta_title": "",
  "new_apps_meta_title": "",
  "videos_meta_title": "",
  "cloudinary_upload_preset": "uploads",
  "notice_meta_description": "",
  "hero_title_visible": true,
  "hero_title_color": "classic-dark",
  "last_updated": "2026-12-26T07:03:06.075Z",
  "news_meta_description": "",
  "news_meta_title": "",
  "social_links": {
    "instagram": "",
    "twitter": "",
    "youtube": "",
    "facebook": "",
    "linkedin": ""
  },
  "cloudinary_cloud_name": "o3latewb",
  "contact_meta_description": "",
  "report_removal_meta_description": "",
  "important_notice": "",
  "about_content": "",
  "notice_meta_title": "",
  "contact_directory_disclaimer_text": "",
  "responsibility_meta_description": "",
  "contact_response_time_text": "",
  "faq_meta_description": "",
  "new_apps_meta_description": "",
  "responsibility_meta_title": "",
  "important_notice_heading": "",
  "developers_meta_description": "",
  "disclaimer_heading": "",
  "terms_content": "",
  "ethics_heading": "",
  "ethics_meta_title": "",
  "hero_title_style": "modern",
  "responsibility_content": "",
  "terms_meta_title": "",
  "ethics_meta_description": "",
  "videos_meta_description": "",
  "faq_meta_title": "",
  "privacy_meta_title": "",
  "contact_telegram_warning": "",
  "categories_meta_title": "",
  "disclaimer_meta_title": "",
  "report_removal_meta_title": "",
  "disclaimer_meta_description": "",
  "trending_searches": "",
  "secure_index_title": "",
  "hero_title_text": "",
  "canonical_domain": "",
  "seo_keywords": "",
  "portal_heading": "",
  "seo_title": "",
  "secure_index_subtitle": "",
  "ga_tracking_id": "",
  "hero_title_subtitle": ""
};

export const saveMockSettings = (settings: any) => {
  try {
    localStorage.setItem('store_settings', JSON.stringify(settings));
  } catch (e) {
    console.warn('saveMockSettings storage failed:', e);
  }
  Object.assign(mockSettings, settings);
};

export const mockNews: any[] = [];

export const saveMockNews = (newsList: any[]) => {
  try {
    localStorage.setItem('store_news', JSON.stringify(newsList));
  } catch (e) {
    console.warn('saveMockNews storage failed:', e);
  }
  mockNews.splice(0, mockNews.length, ...newsList);
};

export const mockVideos: any[] = [];

export const saveMockVideos = (videos: VideoItem[]) => {
  try {
    localStorage.setItem('store_videos', JSON.stringify(videos));
  } catch (e) {
    console.warn('saveMockVideos storage failed:', e);
  }
  mockVideos.splice(0, mockVideos.length, ...videos);
};
