import { getClientesOptions } from "@/app/_data-access/cliente/get-clientes-options";
import Header, {
  HeaderLeft,
  HeaderRight,
  HeaderSubtitle,
  HeaderTitle,
} from "../../_components/header";
import { getMotos } from "../../_data-access/moto/get-motos";
import CreateMotoButton from "./_components/create-moto-button";
import MotosTable from "./_components/motos-table";

const MotosPage = async () => {
  const [motos, clientes] = await Promise.all([
    getMotos(),
    getClientesOptions(),
  ]);

  return (
    <div className="m-8 w-full space-y-8 overflow-auto rounded-lg bg-white p-8">
      <Header>
        <HeaderLeft>
          <HeaderSubtitle>Gestão de Motos</HeaderSubtitle>
          <HeaderTitle>Motos</HeaderTitle>
        </HeaderLeft>
        <HeaderRight>
          <CreateMotoButton clientes={clientes} />
        </HeaderRight>
      </Header>
      <MotosTable motos={motos} clientes={clientes} />
    </div>
  );
};

export default MotosPage;
