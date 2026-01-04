import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, CreditCard, MoreVertical, Search } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { fetchCards } from '../../features/card/cardSlice';
import { PageHeader } from '../../components/layout';
import { Button, Table, Pagination, Badge, SearchInput, Spinner, EmptyState } from '../../components/common';
import type { LoyaltyCard } from '../../features/card/cardTypes';

const CardsListPage = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { cards, loading, pagination } = useAppSelector((state) => state.card);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    dispatch(fetchCards({ page: 0, size: 20 }));
  }, [dispatch]);

  const handlePageChange = (page: number) => {
    dispatch(fetchCards({ page, size: pagination.size }));
  };

  const handleSearch = () => {
    dispatch(fetchCards({ page: 0, size: pagination.size, search: searchTerm }));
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

  const columns = [
    {
      header: 'Card',
      accessor: (card: LoyaltyCard) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary-100 flex items-center justify-center">
            <CreditCard className="w-5 h-5 text-primary-600" />
          </div>
          <div>
            <div className="font-medium text-gray-900 font-mono">{card.cardNumber}</div>
            <div className="text-sm text-gray-500">{card.cardType}</div>
          </div>
        </div>
      ),
    },
    {
      header: 'Customer',
      accessor: (card: LoyaltyCard) => (
        <div>
          <div className="text-gray-900">{card.customerName}</div>
          <div className="text-sm text-gray-500">{card.customerPhone}</div>
        </div>
      ),
    },
    {
      header: 'Points',
      accessor: (card: LoyaltyCard) => (
        <div className="text-right">
          <div className="font-semibold text-primary-600">{card.currentPoints.toLocaleString()}</div>
          <div className="text-xs text-gray-500">
            Lifetime: {card.lifetimePoints.toLocaleString()}
          </div>
        </div>
      ),
    },
    {
      header: 'Status',
      accessor: (card: LoyaltyCard) => getStatusBadge(card.status),
    },
    {
      header: 'Referrer',
      accessor: (card: LoyaltyCard) => (
        <span className="text-gray-600">{card.referrerCardNumber || '-'}</span>
      ),
    },
    {
      header: 'Enrolled',
      accessor: (card: LoyaltyCard) => (
        <span className="text-gray-600">
          {new Date(card.enrolledAt).toLocaleDateString()}
        </span>
      ),
    },
    {
      header: '',
      accessor: (card: LoyaltyCard) => (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate(`/cards/${card.id}`)}
        >
          <MoreVertical className="w-4 h-4" />
        </Button>
      ),
    },
  ];

  if (loading && cards.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        title="Loyalty Cards"
        subtitle="Manage customer loyalty cards and points"
        action={
          <Button onClick={() => navigate('/cards/new')}>
            <Plus className="w-4 h-4 mr-2" />
            New Card
          </Button>
        }
      />

      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-4 border-b border-gray-200 flex gap-4">
          <div className="flex-1">
            <SearchInput
              value={searchTerm}
              onChange={setSearchTerm}
              placeholder="Search by card number, name, or phone..."
            />
          </div>
          <Button variant="secondary" onClick={handleSearch}>
            <Search className="w-4 h-4 mr-2" />
            Search
          </Button>
        </div>

        {cards.length === 0 ? (
          <EmptyState
            icon={<CreditCard className="w-12 h-12" />}
            title="No loyalty cards found"
            description={searchTerm ? 'Try adjusting your search' : 'Get started by creating the first loyalty card'}
            action={
              !searchTerm && (
                <Button onClick={() => navigate('/cards/new')}>
                  <Plus className="w-4 h-4 mr-2" />
                  New Card
                </Button>
              )
            }
          />
        ) : (
          <>
            <Table columns={columns} data={cards} />
            {pagination.totalPages > 1 && (
              <div className="p-4 border-t border-gray-200">
                <Pagination
                  currentPage={pagination.page}
                  totalPages={pagination.totalPages}
                  onPageChange={handlePageChange}
                />
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default CardsListPage;
