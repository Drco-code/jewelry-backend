const isProduction = process.env.NODE_ENV === "production";

// A simple logger utility that conditionally logs messages based on the environment
export const logger = {

  info: (...args: any[]) => {
    if (!isProduction) {
      console.log("[INFO]", ...args);
    }
},
    
  debug: (...args: any[]) => {
    if (!isProduction) {
      console.log("[DEBUG]", ...args);
    }
  },

  error: (...args: any[]) => {
    // Always log errors, even in production
    console.error("[ERROR]", ...args);
  },

  sensitive: (...args: any[]) => {
    // Never log sensitive information in production
    if (!isProduction) {
      console.log("[SENSITIVE]", ...args);
    }
  },
};
