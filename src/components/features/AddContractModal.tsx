import { useState } from 'react';
import { useGameStore } from '../../stores/gameStore';
import { useUIStore } from '../../stores/uiStore';
import { Modal, Button, Input, Textarea, Select } from '../ui';
import type { ContractStatus, ContractType } from '../../types';
import styles from './AddQuestModal.module.css';

export function AddContractModal() {
  const { addContract } = useGameStore();
  const { isAddContractModalOpen, closeAddContractModal } = useUIStore();

  const [name, setName] = useState('');
  const [value, setValue] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState<ContractType>('one-time');
  const [status, setStatus] = useState<ContractStatus>('pipeline');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !value.trim()) return;

    addContract({
      name: name.trim(),
      value: value.trim(),
      description: description.trim(),
      type,
      status,
    });

    setName('');
    setValue('');
    setDescription('');
    setType('one-time');
    setStatus('pipeline');
    closeAddContractModal();
  };

  return (
    <Modal isOpen={isAddContractModalOpen} onClose={closeAddContractModal} title="NEW CONTRACT">
      <form onSubmit={handleSubmit} className={styles.form}>
        <Input
          label="Contract Name"
          placeholder="Client or project name..."
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <Input
          label="Value"
          placeholder="$500 or $500/mo"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          required
        />

        <Textarea
          label="Description"
          placeholder="Contract details..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <Select
          label="Type"
          value={type}
          onChange={(e) => setType(e.target.value as ContractType)}
          options={[
            { value: 'one-time', label: 'One-time' },
            { value: 'recurring', label: 'Recurring' },
          ]}
        />

        <Select
          label="Status"
          value={status}
          onChange={(e) => setStatus(e.target.value as ContractStatus)}
          options={[
            { value: 'pipeline', label: 'Pipeline' },
            { value: 'active', label: 'Active' },
            { value: 'completed', label: 'Completed' },
          ]}
        />

        <div className={styles.actions}>
          <Button type="button" variant="ghost" onClick={closeAddContractModal}>
            CANCEL
          </Button>
          <Button type="submit" variant="primary">
            CREATE CONTRACT
          </Button>
        </div>
      </form>
    </Modal>
  );
}
