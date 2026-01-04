import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import { cardApi } from '../../api/cardApi';
import type { CardState, LoyaltyCard, CreateCardRequest, PointTransaction, CardConfiguration, CategoryPointConfig, CategoryDiscount } from './cardTypes';
import type { PageResponse } from '../../types';

const initialState: CardState = {
  cards: [],
  selectedCard: null,
  transactions: [],
  configuration: null,
  loading: false,
  error: null,
  pagination: {
    page: 0,
    size: 20,
    totalElements: 0,
    totalPages: 0,
  },
};

export const fetchCards = createAsyncThunk(
  'card/fetchCards',
  async (params: { page?: number; size?: number; search?: string } = {}, { rejectWithValue }) => {
    try {
      const response = await cardApi.getCards(params);
      return response.data.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch cards');
    }
  }
);

export const fetchCardById = createAsyncThunk(
  'card/fetchCardById',
  async (id: number, { rejectWithValue }) => {
    try {
      const response = await cardApi.getCardById(id);
      return response.data.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch card');
    }
  }
);

export const fetchCardByNumber = createAsyncThunk(
  'card/fetchCardByNumber',
  async (cardNumber: string, { rejectWithValue }) => {
    try {
      const response = await cardApi.getCardByNumber(cardNumber);
      return response.data.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch card');
    }
  }
);

export const createCard = createAsyncThunk(
  'card/createCard',
  async (data: CreateCardRequest, { rejectWithValue }) => {
    try {
      const response = await cardApi.createCard(data);
      return response.data.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to create card');
    }
  }
);

export const linkReferrer = createAsyncThunk(
  'card/linkReferrer',
  async ({ cardId, referrerCardNumber }: { cardId: number; referrerCardNumber: string }, { rejectWithValue }) => {
    try {
      const response = await cardApi.linkReferrer(cardId, referrerCardNumber);
      return response.data.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to link referrer');
    }
  }
);

export const fetchTransactions = createAsyncThunk(
  'card/fetchTransactions',
  async ({ cardId, page, size }: { cardId: number; page?: number; size?: number }, { rejectWithValue }) => {
    try {
      const response = await cardApi.getTransactions(cardId, { page, size });
      return response.data.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch transactions');
    }
  }
);

export const fetchConfiguration = createAsyncThunk(
  'card/fetchConfiguration',
  async (_, { rejectWithValue }) => {
    try {
      const response = await cardApi.getConfiguration();
      return response.data.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch configuration');
    }
  }
);

export const updateConfiguration = createAsyncThunk(
  'card/updateConfiguration',
  async (data: Partial<CardConfiguration>, { rejectWithValue }) => {
    try {
      const response = await cardApi.updateConfiguration(data);
      return response.data.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update configuration');
    }
  }
);

export const enableCardSystem = createAsyncThunk(
  'card/enableCardSystem',
  async (_, { rejectWithValue }) => {
    try {
      const response = await cardApi.enableCardSystem();
      return response.data.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to enable card system');
    }
  }
);

export const disableCardSystem = createAsyncThunk(
  'card/disableCardSystem',
  async (_, { rejectWithValue }) => {
    try {
      const response = await cardApi.disableCardSystem();
      return response.data.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to disable card system');
    }
  }
);

export const saveCategoryPointConfig = createAsyncThunk(
  'card/saveCategoryPointConfig',
  async (data: CategoryPointConfig, { rejectWithValue }) => {
    try {
      const response = await cardApi.saveCategoryPointConfig(data);
      return response.data.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to save category config');
    }
  }
);

export const saveCategoryDiscount = createAsyncThunk(
  'card/saveCategoryDiscount',
  async (data: CategoryDiscount, { rejectWithValue }) => {
    try {
      const response = await cardApi.saveCategoryDiscount(data);
      return response.data.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to save category discount');
    }
  }
);

const cardSlice = createSlice({
  name: 'card',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearSelectedCard: (state) => {
      state.selectedCard = null;
      state.transactions = [];
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch cards
      .addCase(fetchCards.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCards.fulfilled, (state, action: PayloadAction<PageResponse<LoyaltyCard>>) => {
        state.loading = false;
        state.cards = action.payload.content;
        state.pagination = {
          page: action.payload.page,
          size: action.payload.size,
          totalElements: action.payload.totalElements,
          totalPages: action.payload.totalPages,
        };
      })
      .addCase(fetchCards.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // Fetch card by id
      .addCase(fetchCardById.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCardById.fulfilled, (state, action: PayloadAction<LoyaltyCard>) => {
        state.loading = false;
        state.selectedCard = action.payload;
      })
      .addCase(fetchCardById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // Fetch card by number
      .addCase(fetchCardByNumber.fulfilled, (state, action: PayloadAction<LoyaltyCard>) => {
        state.selectedCard = action.payload;
      })

      // Create card
      .addCase(createCard.pending, (state) => {
        state.loading = true;
      })
      .addCase(createCard.fulfilled, (state, action: PayloadAction<LoyaltyCard>) => {
        state.loading = false;
        state.cards.unshift(action.payload);
      })
      .addCase(createCard.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // Link referrer
      .addCase(linkReferrer.fulfilled, (state, action: PayloadAction<LoyaltyCard>) => {
        state.selectedCard = action.payload;
        const index = state.cards.findIndex(c => c.id === action.payload.id);
        if (index !== -1) {
          state.cards[index] = action.payload;
        }
      })

      // Fetch transactions
      .addCase(fetchTransactions.fulfilled, (state, action: PayloadAction<PageResponse<PointTransaction>>) => {
        state.transactions = action.payload.content;
      })

      // Fetch configuration
      .addCase(fetchConfiguration.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchConfiguration.fulfilled, (state, action: PayloadAction<CardConfiguration>) => {
        state.loading = false;
        state.configuration = action.payload;
      })
      .addCase(fetchConfiguration.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // Update configuration
      .addCase(updateConfiguration.fulfilled, (state, action: PayloadAction<CardConfiguration>) => {
        state.configuration = action.payload;
      })

      // Enable/Disable card system
      .addCase(enableCardSystem.fulfilled, (state, action: PayloadAction<CardConfiguration>) => {
        state.configuration = action.payload;
      })
      .addCase(disableCardSystem.fulfilled, (state, action: PayloadAction<CardConfiguration>) => {
        state.configuration = action.payload;
      });
  },
});

export const { clearError, clearSelectedCard } = cardSlice.actions;
export default cardSlice.reducer;
