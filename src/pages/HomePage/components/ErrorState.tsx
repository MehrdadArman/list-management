interface ErrorStateProps {
  message: string;
}

const ErrorState = ({ message }: ErrorStateProps) => (
  <div className="flex h-full items-center justify-center py-16">
    <span className="text-destructive text-center text-lg font-semibold">
      {message}
    </span>
  </div>
);

export default ErrorState;
