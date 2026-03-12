import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Card, Title, Paragraph, Button, FAB } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useQRConfig } from '../hooks/useQRConfig';

export const DashboardScreen: React.FC = () => {
  const { config, clearConfig } = useQRConfig();

  const mockData = {
    totalPayments: 12,
    nextPayment: {
      name: 'Electricidad de Caracas',
      amount: 25.50,
      date: '2024-01-15',
    },
    recentTransactions: [
      { id: 1, name: 'CANTV', amount: 15.00, date: '2024-01-10', status: 'completed' },
      { id: 2, name: 'Movilnet', amount: 20.00, date: '2024-01-08', status: 'completed' },
      { id: 3, name: 'Alquiler', amount: 500.00, date: '2024-01-05', status: 'completed' },
    ],
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Dashboard</Text>
          {config && (
            <Text style={styles.serverInfo}>
              Conectado a: {config.server}
            </Text>
          )}
        </View>
        <TouchableOpacity onPress={clearConfig} style={styles.configButton}>
          <Icon name="settings" size={24} color="#FF6B35" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Tarjeta de Resumen */}
        <Card style={styles.summaryCard}>
          <Card.Content>
            <Title style={styles.cardTitle}>Resumen de Pagos</Title>
            <View style={styles.summaryRow}>
              <View style={styles.summaryItem}>
                <Text style={styles.summaryValue}>{mockData.totalPayments}</Text>
                <Text style={styles.summaryLabel}>Pagos Totales</Text>
              </View>
              <View style={styles.summaryItem}>
                <Text style={styles.summaryValue}>${mockData.nextPayment.amount.toFixed(2)}</Text>
                <Text style={styles.summaryLabel}>Próximo Pago</Text>
              </View>
            </View>
          </Card.Content>
        </Card>

        {/* Próximo Pago */}
        <Card style={styles.nextPaymentCard}>
          <Card.Content>
            <Title style={styles.cardTitle}>Próximo Pago</Title>
            <View style={styles.nextPaymentInfo}>
              <Icon name="event" size={24} color="#FF6B35" />
              <View style={styles.nextPaymentDetails}>
                <Text style={styles.nextPaymentName}>{mockData.nextPayment.name}</Text>
                <Text style={styles.nextPaymentAmount}>
                  ${mockData.nextPayment.amount.toFixed(2)}
                </Text>
                <Text style={styles.nextPaymentDate}>
                  {mockData.nextPayment.date}
                </Text>
              </View>
            </View>
            <Button
              mode="contained"
              style={styles.approveButton}
              color="#FF6B35"
              onPress={() => {
                // Lógica para aprobar pago
              }}
            >
              Aprobar Pago
            </Button>
          </Card.Content>
        </Card>

        {/* Transacciones Recientes */}
        <Card style={styles.transactionsCard}>
          <Card.Content>
            <Title style={styles.cardTitle}>Transacciones Recientes</Title>
            {mockData.recentTransactions.map((transaction) => (
              <View key={transaction.id} style={styles.transactionItem}>
                <View style={styles.transactionInfo}>
                  <Text style={styles.transactionName}>{transaction.name}</Text>
                  <Text style={styles.transactionDate}>{transaction.date}</Text>
                </View>
                <View style={styles.transactionAmount}>
                  <Text style={styles.amount}>${transaction.amount.toFixed(2)}</Text>
                  <Icon 
                    name="check-circle" 
                    size={20} 
                    color="#28A745" 
                  />
                </View>
              </View>
            ))}
          </Card.Content>
        </Card>

        {/* Acciones Rápidas */}
        <Card style={styles.actionsCard}>
          <Card.Content>
            <Title style={styles.cardTitle}>Acciones Rápidas</Title>
            <View style={styles.actionsGrid}>
              <TouchableOpacity style={styles.actionItem}>
                <Icon name="add" size={30} color="#FF6B35" />
                <Text style={styles.actionLabel}>Nuevo Pago</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionItem}>
                <Icon name="account-balance" size={30} color="#4A90E2" />
                <Text style={styles.actionLabel}>Cuentas</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionItem}>
                <Icon name="people" size={30} color="#28A745" />
                <Text style={styles.actionLabel}>Beneficiarios</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionItem}>
                <Icon name="history" size={30} color="#FF6B35" />
                <Text style={styles.actionLabel}>Historial</Text>
              </TouchableOpacity>
            </View>
          </Card.Content>
        </Card>
      </ScrollView>

      <FAB
        icon="qr-code-scanner"
        style={styles.fab}
        onPress={() => {
          // Navegar al escáner QR
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333333',
  },
  serverInfo: {
    fontSize: 12,
    color: '#666666',
    marginTop: 2,
  },
  configButton: {
    padding: 8,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  summaryCard: {
    marginBottom: 20,
  },
  nextPaymentCard: {
    marginBottom: 20,
  },
  transactionsCard: {
    marginBottom: 20,
  },
  actionsCard: {
    marginBottom: 80,
  },
  cardTitle: {
    fontSize: 18,
    marginBottom: 15,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  summaryItem: {
    alignItems: 'center',
  },
  summaryValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FF6B35',
  },
  summaryLabel: {
    fontSize: 14,
    color: '#666666',
    marginTop: 5,
  },
  nextPaymentInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  nextPaymentDetails: {
    marginLeft: 15,
    flex: 1,
  },
  nextPaymentName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
  },
  nextPaymentAmount: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FF6B35',
    marginTop: 5,
  },
  nextPaymentDate: {
    fontSize: 14,
    color: '#666666',
    marginTop: 2,
  },
  approveButton: {
    marginTop: 10,
  },
  transactionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  transactionInfo: {
    flex: 1,
  },
  transactionName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
  },
  transactionDate: {
    fontSize: 14,
    color: '#666666',
    marginTop: 2,
  },
  transactionAmount: {
    alignItems: 'flex-end',
  },
  amount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
  },
  actionsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    flexWrap: 'wrap',
  },
  actionItem: {
    alignItems: 'center',
    width: 80,
    marginVertical: 10,
  },
  actionLabel: {
    fontSize: 12,
    color: '#666666',
    marginTop: 5,
    textAlign: 'center',
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: '#FF6B35',
  },
});
