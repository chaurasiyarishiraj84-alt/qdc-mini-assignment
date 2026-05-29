import React from 'react';
import type { Order } from './App';

interface Props {
  orders: Order[];
  selectedStatus: string;
}

const statusLabel: Record<string, string> = {
  received: 'Received',
  in_cleaning: 'In Cleaning',
  ready: 'Ready',
  delivered: 'Delivered',
};

export const OrdersList: React.FC<Props> = ({
  orders,
  selectedStatus,
}) => {
  return (
    <div className="orders-grid">
      {orders.map((order) => {
        const garments =
          selectedStatus === 'all'
            ? order.garments
            : order.garments.filter(
                (g) => g.status === selectedStatus
              );

        if (garments.length === 0) {
          return null;
        }

        return (
          <div key={order.id} className="order-card">
            <div className="order-header">
              <span className="order-id">{order.id}</span>
              <span className="customer">
                {order.customerName}
              </span>
            </div>

            <div className="created">
              Created:{' '}
              {new Date(order.createdAt).toLocaleString()}
            </div>

            <ul className="garment-list">
              {garments.map((g) => (
                <li key={g.id} className="garment-item">
                  <span>{g.description}</span>

                  <span className={`status ${g.status}`}>
                    {statusLabel[g.status]}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
};