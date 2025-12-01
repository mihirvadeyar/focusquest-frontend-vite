import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Button, Modal } from "react-bootstrap";
import { ENDPOINTS } from "../config/api";

interface LoginModalProps {
  children: React.ReactNode;
}

const LoginModal: React.FC<LoginModalProps> = ({ children }) => {
  const { token } = useAuth();

  const handleLogin = () => {
    // Redirects browser to AuthService's Google OAuth2 login endpoint
    window.location.href = ENDPOINTS.auth.googleLogin;
  };

  // If we have a token, render children
  if (token) {
    return <>{children}</>;
  }

  // No token - show login modal
  return (
    <Modal 
      size="sm" 
      show={true}
      onHide={() => {}}
      centered 
      backdrop="static"
      keyboard={false}
      aria-labelledby="example-modal-sizes-title-sm"
    >
      <Modal.Header>
        <Modal.Title id="example-modal-sizes-title-sm">Login to continue</Modal.Title>
      </Modal.Header>
      <Modal.Body className="text-center">
        <Button variant="primary" onClick={handleLogin}>
          Login with Google
        </Button>
      </Modal.Body>
    </Modal>
  );
};

export default LoginModal;