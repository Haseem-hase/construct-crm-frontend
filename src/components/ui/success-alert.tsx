import React from 'react';
import { Alert } from './alert';

interface SuccessAlertProps {
  title: string;
  description: string;
  show: boolean;
  onClose?: () => void;
}

export function SuccessAlert({ title, description, show, onClose }: SuccessAlertProps) {
  return (
    <Alert
      variant="success"
      title={title}
      description={description}
      show={show}
      onClose={onClose}
    />
  );
}
