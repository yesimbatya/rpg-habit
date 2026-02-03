import { useGameStore } from '../../stores/gameStore';
import { Card, CardHeader, Badge, SectionTitle } from '../ui';
import type { ContractStatus } from '../../types';
import styles from './Contracts.module.css';

export function Contracts() {
  const { contracts, updateContract } = useGameStore();

  const activeCount = contracts.filter((c) => c.status === 'active').length;
  const pipelineCount = contracts.filter((c) => c.status === 'pipeline').length;

  const getStatusVariant = (status: ContractStatus) => {
    switch (status) {
      case 'active':
        return 'success';
      case 'pipeline':
        return 'dim';
      case 'completed':
        return 'info';
      default:
        return 'dim';
    }
  };

  const getNextStatus = (status: ContractStatus): ContractStatus => {
    switch (status) {
      case 'pipeline':
        return 'active';
      case 'active':
        return 'completed';
      default:
        return 'pipeline';
    }
  };

  return (
    <Card>
      <CardHeader>
        <SectionTitle>GUILD CONTRACTS</SectionTitle>
        <span className={styles.count}>
          {activeCount} ACTIVE / {pipelineCount} PIPELINE
        </span>
      </CardHeader>

      <div className={styles.grid}>
        {contracts.map((contract) => {
          const nextStatus = getNextStatus(contract.status);
          return (
            <button
              key={contract.id}
              className={styles.contract}
              onClick={() =>
                updateContract(contract.id, {
                  status: nextStatus,
                })
              }
              type="button"
              aria-label={`Set ${contract.name} status to ${nextStatus}`}
              title={`Click to move to ${nextStatus}`}
            >
            <div className={styles.contractHeader}>
              <span className={styles.name}>{contract.name}</span>
              <span className={styles.value}>{contract.value}</span>
            </div>
            <div className={styles.meta}>
              <Badge variant={getStatusVariant(contract.status)}>{contract.status}</Badge>
              <span className={styles.type}>{contract.type}</span>
            </div>
            <p className={styles.description}>{contract.description}</p>
            </button>
          );
        })}
      </div>
    </Card>
  );
}
