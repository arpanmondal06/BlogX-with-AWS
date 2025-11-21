
// Load runtime env (injected via env.js at container startup in ECS)
const runtimeEnv = (typeof window !== 'undefined' && window.__APP_CONFIG__) 
  ? window.__APP_CONFIG__ 
  : {};

// Final config object that supports both runtime + build-time env
const conf = {
  appwriteUrl:
    runtimeEnv.VITE_APPWRITE_URL ||
    import.meta.env.VITE_APPWRITE_URL ||
    "",

  appwriteProjectId:
    runtimeEnv.VITE_APPWRITE_PROJECT_ID ||
    import.meta.env.VITE_APPWRITE_PROJECT_ID ||
    "",

  appwriteDatabaseId:
    runtimeEnv.VITE_APPWRITE_DATABASE_ID ||
    import.meta.env.VITE_APPWRITE_DATABASE_ID ||
    "",

  appwriteCollectionId:
    runtimeEnv.VITE_APPWRITE_COLLECTION_ID ||
    import.meta.env.VITE_APPWRITE_COLLECTION_ID ||
    "",

  appwriteBucketId:
    runtimeEnv.VITE_APPWRITE_BUCKET_ID ||
    import.meta.env.VITE_APPWRITE_BUCKET_ID ||
    "",

  tinymceapikey:
    runtimeEnv.VITE_TINYMCE_API_KEY ||
    import.meta.env.VITE_TINYMCE_API_KEY ||
    "",
};

export default conf;