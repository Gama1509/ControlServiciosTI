
'use client';
import Layout from '@/components/layout/Layout';
import withAuth from '@/components/auth/withAuth';
import Card from '@/components/ui/Card';
import { useServicios } from '@/hooks/useServicios';
import { useCatalogos } from '@/hooks/useCatalogos';
import { BarChart, PieChart } from 'lucide-react';

const DashboardPage = () => {
  const { data: estados, isLoading: isLoadingEstados } = useCatalogos('estados');

  const findStateId = (name) => estados?.find((e) => e.nombre === name)?.id_estado;

  const { data: openServices, isLoading: isLoadingOpen } = useServicios({ estado: findStateId('Abierto') }, { enabled: !!estados });
  const { data: inProgressServices, isLoading: isLoadingInProgress } = useServicios({ estado: findStateId('En Proceso') }, { enabled: !!estados });
  const { data: closedServices, isLoading: isLoadingClosed } = useServicios({ estado: findStateId('Cerrado') }, { enabled: !!estados });

  const isLoading = isLoadingEstados || isLoadingOpen || isLoadingInProgress || isLoadingClosed;

  const stats = [
    { title: 'Tickets Abiertos', value: isLoading ? '...' : openServices?.meta.total, color: 'text-danger' },
    { title: 'Tickets en Proceso', value: isLoading ? '...' : inProgressServices?.meta.total, color: 'text-accent' },
    { title: 'Tickets Cerrados', value: isLoading ? '...' : closedServices?.meta.total, color: 'text-secondary' },
  ];

  return (
    <Layout>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <h3 className="text-text-muted">{stat.title}</h3>
            <p className={`text-4xl font-bold ${stat.color}`}>{stat.value}</p>
          </Card>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h3 className="font-semibold text-text-primary mb-4">Tickets por Prioridad</h3>
          <div className="flex items-center justify-center h-64 bg-gray-100 rounded">
            <BarChart className="w-16 h-16 text-gray-400" />
            <span className="ml-2 text-gray-500">Gráfico en desarrollo</span>
          </div>
        </Card>
        <Card>
          <h3 className="font-semibold text-text-primary mb-4">Tickets por Categoría</h3>
          <div className="flex items-center justify-center h-64 bg-gray-100 rounded">
            <PieChart className="w-16 h-16 text-gray-400" />
            <span className="ml-2 text-gray-500">Gráfico en desarrollo</span>
          </div>
        </Card>
      </div>
    </Layout>
  );
};

export default withAuth(DashboardPage);
