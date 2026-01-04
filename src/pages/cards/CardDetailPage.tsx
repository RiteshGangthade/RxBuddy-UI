import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, CreditCard, User, Phone, Calendar, TrendingUp, TrendingDown, Link2, History } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { fetchCardById, fetchTransactions, linkReferrer } from '../../features/card/cardSlice';
import { PageHeader } from '../../components/layout';
import { Button, Card, CardHeader, Badge, Spinner, Modal, Input, Table } from '../../components/common';
import type { PointTransaction } from '../../features/card/cardTypes';

const CardDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { selectedCard, transactions, loading } = useAppSelector((state) => state.card);
  const [linkModal, setLinkModal] = useState(false);
  const [referrerCardNumber, setReferrerCardNumber] = useState('');

  useEffect(() => {
    if (id) {
      dispatch(fetchCardById(Number(id)));
      dispatch(fetchTransactions({ cardId: Number(id), page: 0, size: 10 }));
    }
  }, [dispatch, id]);

  const handleLinkReferrer = async () => {
    if (!id || !referrerCardNumber) return;
    await dispatch(linkReferrer({ cardId: Number(id), referrerCardNumber }));
    setLinkModal(false);
    setReferrerCardNumber('');
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, 'success' | 'warning' | 'danger' | 'secondary'> = {
      ACTIVE: 'success',
      SUSPENDED: 'warning',
      EXPIRED: 'danger',
      CANCELLED: 'secondary',
    };
    return <Badge variant={variants[status] || 'secondary'}>{status}</Badge>;
  };

  const getTransactionTypeBadge = (type: string) => {
    const isCredit = ['EARNED', 'BONUS', 'REFERRAL_BONUS', 'ADJUSTMENT_CREDIT'].includes(type);
    return (
      <div className="flex items-center gap-2">
        {isCredit ? (
          <TrendingUp className="w-4 h-4 text-green-600" />
        ) : (
          <TrendingDown className="w-4 h-4 text-red-600" />
        )}
        <span className={isCredit ? 'text-green-600' : 'text-red-600'}>{type}</span>
      </div>
    );
  };

  const transactionColumns = [
    {
      header: 'Date',
      accessor: (tx: PointTransaction) => (
        <span className="text-gray-600">
          {new Date(tx.transactionDate).toLocaleString()}
        </span>
      ),
    },
    {
      header: 'Type',
      accessor: (tx: PointTransaction) => getTransactionTypeBadge(tx.transactionType),
    },
    {
      header: 'Points',
      accessor: (tx: PointTransaction) => (
        <span className={`font-semibold ${tx.points >= 0 ? 'text-green-600' : 'text-red-600'}`}>
          {tx.points >= 0 ? '+' : ''}{tx.points}
        </span>
      ),
    },
    {
      header: 'Balance',
      accessor: (tx: PointTransaction) => (
        <span className="text-gray-900">{tx.balanceAfter.toLocaleString()}</span>
      ),
    },
    {
      header: 'Description',
      accessor: (tx: PointTransaction) => (
        <span className="text-gray-600 text-sm">{tx.description || '-'}</span>
      ),
    },
  ];

  if (loading || !selectedCard) {
    return (
      <div className="flex items-center justify-center h-64">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        title={`Card: ${selectedCard.cardNumber}`}
        subtitle={selectedCard.customerName}
        action={
          <Button variant="secondary" onClick={() => navigate('/cards')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Card Info */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <h3 className="text-lg font-semibold">Card Information</h3>
            </CardHeader>
            <div className="p-6">
              {/* Card Visual */}
              <div className="bg-gradient-to-br from-primary-600 to-primary-800 rounded-xl p-6 text-white mb-6">
                <div className="flex justify-between items-start mb-8">
                  <div>
                    <p className="text-primary-200 text-sm">Loyalty Card</p>
                    <p className="text-2xl font-bold tracking-wider">{selectedCard.cardNumber}</p>
                  </div>
                  <CreditCard className="w-10 h-10 text-primary-200" />
                </div>
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-primary-200 text-xs">CARD HOLDER</p>
                    <p className="font-semibold">{selectedCard.customerName}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-primary-200 text-xs">POINTS</p>
                    <p className="text-2xl font-bold">{selectedCard.currentPoints.toLocaleString()}</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="text-sm text-gray-500">Customer Name</label>
                  <p className="font-medium flex items-center gap-2">
                    <User className="w-4 h-4 text-gray-400" />
                    {selectedCard.customerName}
                  </p>
                </div>
                <div>
                  <label className="text-sm text-gray-500">Phone</label>
                  <p className="font-medium flex items-center gap-2">
                    <Phone className="w-4 h-4 text-gray-400" />
                    {selectedCard.customerPhone}
                  </p>
                </div>
                <div>
                  <label className="text-sm text-gray-500">Card Type</label>
                  <p className="font-medium">{selectedCard.cardType}</p>
                </div>
                <div>
                  <label className="text-sm text-gray-500">Status</label>
                  <p>{getStatusBadge(selectedCard.status)}</p>
                </div>
                <div>
                  <label className="text-sm text-gray-500">Enrolled On</label>
                  <p className="font-medium flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    {new Date(selectedCard.enrolledAt).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <label className="text-sm text-gray-500">Expiry Date</label>
                  <p className="font-medium">
                    {selectedCard.expiryDate
                      ? new Date(selectedCard.expiryDate).toLocaleDateString()
                      : 'No Expiry'}
                  </p>
                </div>
              </div>
            </div>
          </Card>

          {/* Transactions */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <History className="w-5 h-5" />
                  Recent Transactions
                </h3>
              </div>
            </CardHeader>
            {transactions.length > 0 ? (
              <Table columns={transactionColumns} data={transactions} />
            ) : (
              <div className="p-8 text-center text-gray-500">
                No transactions yet
              </div>
            )}
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <h3 className="text-lg font-semibold">Points Summary</h3>
            </CardHeader>
            <div className="p-6 space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-600">Current Points</span>
                <span className="font-bold text-primary-600 text-xl">
                  {selectedCard.currentPoints.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Lifetime Earned</span>
                <span className="font-semibold text-green-600">
                  +{selectedCard.lifetimePoints.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Total Redeemed</span>
                <span className="font-semibold text-red-600">
                  -{selectedCard.redeemedPoints.toLocaleString()}
                </span>
              </div>
              <div className="h-px bg-gray-200 my-2" />
              <div className="flex justify-between">
                <span className="text-gray-600">Referral Earnings</span>
                <span className="font-semibold text-blue-600">
                  {selectedCard.referralEarnings?.toLocaleString() || 0}
                </span>
              </div>
            </div>
          </Card>

          <Card>
            <CardHeader>
              <h3 className="text-lg font-semibold">Referral</h3>
            </CardHeader>
            <div className="p-6 space-y-4">
              {selectedCard.referrerCardNumber ? (
                <div>
                  <label className="text-sm text-gray-500">Referred By</label>
                  <p className="font-mono font-medium">{selectedCard.referrerCardNumber}</p>
                </div>
              ) : (
                <Button variant="outline" fullWidth onClick={() => setLinkModal(true)}>
                  <Link2 className="w-4 h-4 mr-2" />
                  Link Referrer
                </Button>
              )}
              <div>
                <label className="text-sm text-gray-500">Referral Count</label>
                <p className="font-semibold">{selectedCard.referralCount || 0} referrals</p>
              </div>
            </div>
          </Card>

          <Card>
            <CardHeader>
              <h3 className="text-lg font-semibold">Actions</h3>
            </CardHeader>
            <div className="p-6 space-y-3">
              <Button variant="primary" fullWidth>
                Add Points
              </Button>
              <Button variant="secondary" fullWidth>
                Redeem Points
              </Button>
              <Button variant="outline" fullWidth>
                View Full History
              </Button>
              {selectedCard.status === 'ACTIVE' ? (
                <Button variant="danger" fullWidth>
                  Suspend Card
                </Button>
              ) : (
                <Button variant="success" fullWidth>
                  Activate Card
                </Button>
              )}
            </div>
          </Card>
        </div>
      </div>

      {/* Link Referrer Modal */}
      <Modal
        isOpen={linkModal}
        onClose={() => setLinkModal(false)}
        title="Link Referrer"
        size="sm"
      >
        <div className="p-6">
          <p className="text-gray-600 mb-4">
            Enter the card number of the person who referred this customer.
          </p>
          <Input
            label="Referrer Card Number"
            value={referrerCardNumber}
            onChange={(e) => setReferrerCardNumber(e.target.value)}
            placeholder="Enter card number"
          />
          <div className="flex gap-3 mt-6">
            <Button variant="secondary" fullWidth onClick={() => setLinkModal(false)}>
              Cancel
            </Button>
            <Button fullWidth onClick={handleLinkReferrer} disabled={!referrerCardNumber}>
              Link Referrer
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default CardDetailPage;
