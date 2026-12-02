import { getMotosOptions } from "@/app/_data-access/ordem-servico/get-motos-options";
import { getClientesOptions } from "@/app/_data-access/cliente/get-clientes-options";
import { getOrdensServico } from "@/app/_data-access/ordem-servico/get-ordens-servico";
import Header, {
  HeaderLeft,
  HeaderRight,
  HeaderSubtitle,
  HeaderTitle,
} from "../../_components/header";
import CreateOsButton from "./_components/create-os-button";
import OsTable from "./_components/os-table";

const OrdensServicoPage = async () => {
  const [ordens, clientes, motos] = await Promise.all([
    getOrdensServico(),
    getClientesOptions(),
    getMotosOptions(),
  ]);
  return (
    <div className="m-8 w-full space-y-8 overflow-auto rounded-lg bg-white p-8">
      <Header>
        <HeaderLeft>
          <HeaderSubtitle>Gestão de Ordem de Serviço</HeaderSubtitle>
          <HeaderTitle>Ordem de Serviço</HeaderTitle>
        </HeaderLeft>
        <HeaderRight>
          <CreateOsButton clientes={clientes} motos={motos} />
        </HeaderRight>
      </Header>
      <OsTable ordens={ordens} />
    </div>
  );
};

export default OrdensServicoPage;
