import { useNavigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { getAppBySlug } from '../data/registry';

// La app de la ruta (/app/:slug) con la navegación y los textos.
// Lo comparten la ficha y la landing de cada app.
export const useAppFromRoute = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();

  const app = getAppBySlug(slug);

  return { app, navigate, t, i18n };
};
