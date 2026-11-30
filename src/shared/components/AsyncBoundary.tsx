import type { ReactNode } from 'react';
import type { AsyncState } from '../types/asyncState';
import { Button } from './Button';
import { Spinner } from './Spinner';

interface AsyncBoundaryProps<T> {
    state: AsyncState<T>;
    renderSuccess: (data: T) => ReactNode;
    onRetry?: () => void;
    isBusy?: boolean;
}

export function AsyncBoundary<T>({ state, renderSuccess, onRetry, isBusy }: AsyncBoundaryProps<T>) {
    switch (state.status) {
        case 'idle':
            return <p>Ожидание...</p>;
        case 'loading':
            return <Spinner />;
        case 'error':
            return (
                <div className="error-container">
                    <p role="alert">Ошибка при загрузке: {state.error}</p>
                    {onRetry && <Button type="button" onClick={onRetry} disabled={isBusy}>Повторить</Button>}
                </div>
            );
        case 'success':
            return <>{renderSuccess(state.data)}</>;
        default:
            const _exhaustiveCheck: never = state;
            return _exhaustiveCheck;
    }
}