declare namespace NodeJS {
  interface ProcessEnv {
    PORT?: string;
    NODE_ENV?: "development" | "production";
    PROD_URL?: string;
    DEV_URL?: string;
    PROD_FILES_ROOT?: string;
    DEV_FILES_ROOT?: string;
    JWT_SECRET?: string;
    MAIL_ID?: string;
    MAIL_PW?: string;
    PRO_COOKIE_DOMAIN?: string;
    DEV_COOKIE_DOMAIN?: string;
    AES_KEY?: string;
  }
}
