import { useState } from 'react';
import Modal from '../dev/Modal';
import './CustomerForm.css';

function CustomerForm({ isOpen, onClose, onAddCustomer }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    balance: '',
    type: 'gets'
  });
  const [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!formData.name.trim()) {
      setError('Please enter a customer name.');
      return;
    }

    if (!formData.phone.trim()) {
      setError('Please enter a valid phone number.');
      return;
    }
    if (!/^\d{10}$/.test(formData.phone.trim())) {
      setError('Phone number must contain exactly 10 digits.');
      return;
    }
    if (formData.balance !== '' && Number(formData.balance) < 0) {
      setError('Opening balance cannot be negative.');
      return;
    }

    onAddCustomer({
      name: formData.name.trim(),
      phone: formData.phone.trim(),
      balance: Number(formData.balance) || 0,
      type: formData.type
    });

    setFormData({ name: '', phone: '', balance: '', type: 'gets' });
    onClose();
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add New Customer">
      <form className="customer-form-layout" onSubmit={handleSubmit}>
        {error && <div className="form-error-alert">{error}</div>}

        <label>
          Customer / Business Name
          <input
            type="text"
            placeholder="e.g. Rahul Sharma"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            autoFocus
          />
        </label>

        <label>
          Phone Number
          <input
            type="tel"
            placeholder="e.g. 9876543210"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          />
        </label>

        <label>
          Opening Balance (₹)
          <input
            type="number"
            min="0"
            placeholder="0"
            value={formData.balance}
            onChange={(e) => setFormData({ ...formData, balance: e.target.value })}
          />
        </label>

        <fieldset className="form-fieldset-wrap">
          <legend>Balance Type</legend>
          <div className="form-type-radios">
            <label className="choice">
              <input
                type="radio"
                name="type"
                checked={formData.type === 'gets'}
                onChange={() => setFormData({ ...formData, type: 'gets' })}
              />
              You will get (उधार)
            </label>
            <label className="choice">
              <input
                type="radio"
                name="type"
                checked={formData.type === 'gives'}
                onChange={() => setFormData({ ...formData, type: 'gives' })}
              />
              You will give (जमा)
            </label>
          </div>
        </fieldset>

        <div className="form-action-row">
          <button type="button" className="btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="primary-button">
            Save Customer
          </button>
        </div>
      </form>
    </Modal>
  );
}

export default CustomerForm;
