import { useGameStore } from '../../stores/gameStore';
import { useUIStore } from '../../stores/uiStore';
import { Card, CardHeader, SectionTitle, Badge, Button } from '../ui';
import styles from './GuildView.module.css';

export function GuildView() {
  const { contracts, treasury, updateContract, removeContract, updateTreasury } = useGameStore();
  const { openAddContractModal } = useUIStore();

  const activeContracts = contracts.filter((c) => c.status === 'active');
  const pipelineContracts = contracts.filter((c) => c.status === 'pipeline');
  const completedContracts = contracts.filter((c) => c.status === 'completed');

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'active':
        return 'success';
      case 'pipeline':
        return 'warning';
      case 'completed':
        return 'info';
      default:
        return 'dim';
    }
  };

  const handleActivate = (contractId: string) => {
    updateContract(contractId, { status: 'active' });
  };

  const handleComplete = (contractId: string, value: string) => {
    updateContract(contractId, { status: 'completed' });
    // Parse value and add to treasury
    const numValue = parseInt(value.replace(/[^0-9]/g, ''), 10);
    if (!isNaN(numValue)) {
      updateTreasury({ current: treasury.current + numValue });
    }
  };

  return (
    <div className={styles.container}>
      {/* Treasury Summary */}
      <Card className={styles.treasuryCard}>
        <div className={styles.treasuryHeader}>
          <SectionTitle>GUILD TREASURY</SectionTitle>
          <Button variant="primary" onClick={openAddContractModal}>
            + NEW CONTRACT
          </Button>
        </div>
        <div className={styles.treasuryStats}>
          <div className={styles.treasuryStat}>
            <span className={styles.treasuryValue}>${treasury.current.toLocaleString()}</span>
            <span className={styles.treasuryLabel}>EARNED</span>
          </div>
          <div className={styles.treasuryStat}>
            <span className={styles.treasuryValue}>${treasury.pipeline.toLocaleString()}</span>
            <span className={styles.treasuryLabel}>PIPELINE</span>
          </div>
          <div className={styles.treasuryStat}>
            <span className={styles.treasuryValue}>${treasury.goal.toLocaleString()}</span>
            <span className={styles.treasuryLabel}>MONTHLY GOAL</span>
          </div>
        </div>
      </Card>

      {/* Active Contracts */}
      <Card>
        <CardHeader>
          <SectionTitle>ACTIVE CONTRACTS</SectionTitle>
          <Badge variant="success">{activeContracts.length}</Badge>
        </CardHeader>
        {activeContracts.length === 0 ? (
          <p className={styles.emptyMessage}>No active contracts. Move items from pipeline or create new ones.</p>
        ) : (
          <div className={styles.contractList}>
            {activeContracts.map((contract) => (
              <div key={contract.id} className={styles.contractCard}>
                <div className={styles.contractMain}>
                  <div className={styles.contractHeader}>
                    <span className={styles.contractName}>{contract.name}</span>
                    <span className={styles.contractValue}>{contract.value}</span>
                  </div>
                  <p className={styles.contractDesc}>{contract.description}</p>
                  <div className={styles.contractMeta}>
                    <Badge variant={getStatusVariant(contract.status)}>{contract.status}</Badge>
                    <span className={styles.contractType}>{contract.type}</span>
                  </div>
                </div>
                <div className={styles.contractActions}>
                  <Button size="sm" variant="primary" onClick={() => handleComplete(contract.id, contract.value)}>
                    COMPLETE
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Pipeline */}
      <Card>
        <CardHeader>
          <SectionTitle>PIPELINE</SectionTitle>
          <Badge variant="warning">{pipelineContracts.length}</Badge>
        </CardHeader>
        {pipelineContracts.length === 0 ? (
          <p className={styles.emptyMessage}>Pipeline is empty. Add new contracts to track potential work.</p>
        ) : (
          <div className={styles.contractList}>
            {pipelineContracts.map((contract) => (
              <div key={contract.id} className={styles.contractCard}>
                <div className={styles.contractMain}>
                  <div className={styles.contractHeader}>
                    <span className={styles.contractName}>{contract.name}</span>
                    <span className={styles.contractValue}>{contract.value}</span>
                  </div>
                  <p className={styles.contractDesc}>{contract.description}</p>
                  <div className={styles.contractMeta}>
                    <Badge variant={getStatusVariant(contract.status)}>{contract.status}</Badge>
                    <span className={styles.contractType}>{contract.type}</span>
                  </div>
                </div>
                <div className={styles.contractActions}>
                  <Button size="sm" variant="secondary" onClick={() => handleActivate(contract.id)}>
                    ACTIVATE
                  </Button>
                  <Button size="sm" variant="danger" onClick={() => removeContract(contract.id)}>
                    REMOVE
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Completed */}
      {completedContracts.length > 0 && (
        <Card>
          <CardHeader>
            <SectionTitle>COMPLETED</SectionTitle>
            <Badge variant="info">{completedContracts.length}</Badge>
          </CardHeader>
          <div className={styles.contractList}>
            {completedContracts.map((contract) => (
              <div key={contract.id} className={`${styles.contractCard} ${styles.completed}`}>
                <div className={styles.contractMain}>
                  <div className={styles.contractHeader}>
                    <span className={styles.contractName}>{contract.name}</span>
                    <span className={styles.contractValue}>{contract.value}</span>
                  </div>
                  <p className={styles.contractDesc}>{contract.description}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
