import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { I18nProvider } from "./i18n";
import { AuthProvider } from "./hooks/useAuth";
import { ToastProvider } from "./components/Toast";
import { SupplierStoreProvider } from "./data/SupplierStore";
import { CompanyStoreProvider } from "./data/CompanyStore";
import { DatasetStoreProvider } from "./data/DatasetStore";
import { MessageStoreProvider } from "./data/MessageStore";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <I18nProvider>
      <AuthProvider>
        <SupplierStoreProvider>
          <CompanyStoreProvider>
            <DatasetStoreProvider>
              <MessageStoreProvider>
              <ToastProvider>
                <App />
              </ToastProvider>
              </MessageStoreProvider>
            </DatasetStoreProvider>
          </CompanyStoreProvider>
        </SupplierStoreProvider>
      </AuthProvider>
    </I18nProvider>
  </React.StrictMode>,
);
