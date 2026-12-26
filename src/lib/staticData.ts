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
    "updated_at": "2026-12-26T04:56:53.953Z",
    "name": "RULAMIN ITS DONE BRO 😘",
    "is_new": true,
    "meta_title": "",
    "screenshots_json": "[]",
    "slug": "rulamin-its-done-bro",
    "is_coming_soon": false,
    "sync_to_public": true,
    "serial_number": 1,
    "created_at": "2026-12-26T04:53:48.524Z",
    "icon_url": "https://res.cloudinary.com/o3latewb/image/upload/v1798261008/raszsgpjk2ptxjpevxvl.png",
    "seo_description": "",
    "reviews": 0,
    "canonical_url": "/app/rulamin-its-done-bro",
    "id": "uu898vfqk",
    "rating": 5,
    "custom_admin_box_heading": "",
    "description_html": "",
    "features_html": "",
    "seo_keywords": "",
    "review_count": 0,
    "faqs": [],
    "video_url": "",
    "red_box_msg": "",
    "screenshots": [],
    "version": "1.0",
    "seo_title": "",
    "og_image_url": "",
    "category": "General",
    "idea_box_msg": "",
    "developer": "Admin",
    "meta_description": "",
    "custom_admin_box_html": "",
    "file_size": "Unknown",
    "publish_date": "",
    "release_notes": "",
    "target_region": "",
    "yellow_box_msg": "",
    "is_hot": false,
    "safety_status": "Verified",
    "faqs_json": "[]",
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
  "logo_url": "",
  "favicon_url": "",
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
  "contact_meta_title": "",
  "ethics_meta_description": "",
  "about_meta_title": "",
  "gemini_model": "gemini-2.5-flash",
  "responsibility_meta_title": "",
  "new_apps_meta_description": "",
  "ethics_meta_title": "",
  "videos_meta_description": "",
  "privacy_meta_description": "",
  "important_notice": "",
  "news_meta_description": "",
  "developers_meta_title": "",
  "social_links": {
    "instagram": "",
    "twitter": "",
    "facebook": "",
    "linkedin": "",
    "youtube": ""
  },
  "new_apps_meta_title": "",
  "contact_response_time_text": "",
  "categories_meta_description": "",
  "terms_meta_description": "",
  "cloudinary_upload_preset": "uploads",
  "terms_content": "",
  "last_updated": "2026-12-26T04:56:03.341Z",
  "contact_meta_description": "",
  "hero_title_color": "classic-dark",
  "report_removal_meta_title": "",
  "report_removal_content": "",
  "hero_title_animation": "fade-in",
  "hero_title_visible": true,
  "about_meta_description": "",
  "cloudinary_cloud_name": "o3latewb",
  "important_notice_heading": "",
  "disclaimer_heading": "",
  "disclaimer_meta_description": "",
  "notice_meta_title": "",
  "notice_meta_description": "",
  "about_content": "",
  "responsibility_meta_description": "",
  "report_removal_meta_description": "",
  "videos_meta_title": "",
  "responsibility_content": "",
  "privacy_content": "",
  "contact_directory_disclaimer_text": "",
  "privacy_meta_title": "",
  "developers_meta_description": "",
  "ethics_heading": "",
  "disclaimer_meta_title": "",
  "categories_meta_title": "",
  "news_meta_title": "",
  "terms_meta_title": "",
  "contact_telegram_warning": "",
  "hero_title_style": "modern",
  "faq_meta_title": "",
  "faq_meta_description": "",
  "portal_heading": "",
  "seo_keywords": "",
  "hero_title_text": "",
  "seo_title": "",
  "trending_searches": "",
  "secure_index_title": "",
  "hero_title_subtitle": "",
  "canonical_domain": "",
  "ga_tracking_id": "",
  "secure_index_subtitle": ""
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
