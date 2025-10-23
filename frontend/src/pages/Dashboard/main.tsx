/**
 * @page DashboardPage
 * @summary Main dashboard page for authenticated users
 * @domain core
 * @type page-component
 * @category dashboard
 */
export const DashboardPage = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Bem-vindo!</h2>
          <p className="text-gray-600">
            Este é o seu painel de controle para gerenciar suas listas de compras.
          </p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Funcionalidades</h2>
          <p className="text-gray-600">As funcionalidades do sistema serão implementadas aqui.</p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Estatísticas</h2>
          <p className="text-gray-600">Visualize suas estatísticas de compras.</p>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
