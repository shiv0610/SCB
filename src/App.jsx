import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { LoanProvider } from './state';
import {
  ApplicationsPage, AuthPage, DashboardPage, DocumentsPage, EligibilityPage,
  EmploymentPage, LoanDetailsPage, LoanTypePage, PersonalPage, ReviewPage, SuccessPage,
} from './pages';

export default function App() {
  return <LoanProvider><Routes>
    <Route path="/" element={<Navigate to="/login" replace />} />
    <Route path="/login" element={<AuthPage />} />
    <Route path="/signup" element={<AuthPage signup />} />
    <Route path="/dashboard" element={<DashboardPage />} />
    <Route path="/apply" element={<LoanTypePage />} />
    <Route path="/apply/eligibility" element={<EligibilityPage />} />
    <Route path="/apply/personal" element={<PersonalPage />} />
    <Route path="/apply/employment" element={<EmploymentPage />} />
    <Route path="/apply/loan-details" element={<LoanDetailsPage />} />
    <Route path="/apply/documents" element={<DocumentsPage />} />
    <Route path="/apply/review" element={<ReviewPage />} />
    <Route path="/apply/success" element={<SuccessPage />} />
    <Route path="/applications" element={<ApplicationsPage />} />
    <Route path="*" element={<Navigate to="/login" replace />} />
  </Routes></LoanProvider>;
}
