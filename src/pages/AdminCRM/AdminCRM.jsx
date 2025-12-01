import React from "react";
import "./AdminCRM.scss";

function AdminCRM() {
  return (
    <section className="admin-crm container">

      <div className="page-header">
        <h1>личный кабинет</h1>
        <p>Управление съемками, заявками, галереей и клиентами.</p>
      </div>

     
      <div className="dashboard">
        <div className="dash-card">
          <span className="value">12</span>
          <span className="label">Заявок</span>
        </div>

        <div className="dash-card">
          <span className="value">4</span>
          <span className="label">Ближайшие съемки</span>
        </div>

        <div className="dash-card">
          <span className="value">128</span>
          <span className="label">Фото в галерее</span>
        </div>

        <div className="dash-card">
          <span className="value">7</span>
          <span className="label">Новых клиентов</span>
        </div>
      </div>

     
      <div className="card">
        <h3>Bookings</h3>

        <table>
          <thead>
            <tr>
              <th>Client</th>
              <th>Date</th>
              <th>Status</th>
              <th style={{ textAlign: "right" }}>Actions</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>Anna</td>
              <td>2025-12-02</td>
              <td>
                <span className="tag green">confirmed</span>
              </td>
              <td style={{ textAlign: "right" }}>
                <button className="btn small">Terminé</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

    </section>
  );
}

export default AdminCRM;
