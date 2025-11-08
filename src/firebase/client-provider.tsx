"use client";

import { initializeFirebase } from "@/firebase";
import { FirebaseProvider } from "@/firebase/provider";

// Re-export everything from the provider
export * from "@/firebase/provider";

// Getting the services on the client
const { app, auth, firestore } = initializeFirebase();

/**
 * A client-side provider that initializes Firebase and makes it available to the rest of the app.
 *
 * This provider should be used at the root of your application to ensure that Firebase is
 * initialized only once.
 */
export const FirebaseClientProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  return (
    <FirebaseProvider app={app} auth={auth} firestore={firestore}>
      {children}
    </FirebaseProvider>
  );
};
