import { useEffect, useState } from 'react';
import { subscribe, unsubscribe } from './resources/API';

export function Effects(props: { sourceId: string }) {
    const { sourceId } = props;
    const [lastMessage, setLastMessage] = useState<number | null>(null);

    // Обработчик изменения статуса
    const handleStatusChange = (payload: number) => {
        setLastMessage(payload);
    };

    // Эффект для подписки/отписки при изменении sourceId
    useEffect(() => {
        // При монтировании или смене sourceId подписываемся
        subscribe(sourceId, handleStatusChange);

        // Сбрасываем предыдущее сообщение при смене источника
        setLastMessage(null);

        // Функция очистки - отписываемся при размонтировании или смене sourceId
        return () => {
            unsubscribe(sourceId, handleStatusChange);
        };
    }, [sourceId]);

    // Формируем отображаемое значение
    const displayValue = lastMessage !== null ? lastMessage : -1;

    return (
        <div>
            {sourceId}: {displayValue}
        </div>
    );
}
