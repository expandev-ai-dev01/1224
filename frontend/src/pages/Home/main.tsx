import { Link } from 'react-router-dom';
import { useAuth } from '@/core/contexts/auth';

/**
 * @page HomePage
 * @summary Landing page for the application
 * @domain core
 * @type page-component
 * @category public
 */
export const HomePage = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h1 className="text-5xl font-bold text-gray-900 mb-6">
          Sistema de Gerenciamento de Lista de Compras
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Organize suas compras de forma eficiente e inteligente
        </p>
        <div className="flex gap-4 justify-center">
          {isAuthenticated ? (
            <Link
              to="/dashboard"
              className="px-8 py-3 text-lg font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Ir para Dashboard
            </Link>
          ) : (
            <>
              <Link
                to="/auth/login"
                className="px-8 py-3 text-lg font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Entrar
              </Link>
              <Link
                to="/auth/register"
                className="px-8 py-3 text-lg font-medium text-blue-600 bg-white rounded-lg hover:bg-gray-50 transition-colors border-2 border-blue-600"
              >
                Cadastrar
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default HomePage;
