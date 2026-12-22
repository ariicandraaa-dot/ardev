import { cache } from 'react';
import { getPortfolio as fetchPortfolio, getPost as fetchPost } from './api';

export const getPortfolio = cache(fetchPortfolio);
export const getPost = cache(fetchPost);
