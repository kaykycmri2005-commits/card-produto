import styled from "styled-components";

// Container do card
const Card = styled.div`
  border: 1px solid #ddd;
  border-radius: 10px;
  padding: 16px;
  width: 250px;
  text-align: center;
`;

// Nome do produto
const Nome = styled.h2`
  font-size: 18px;
`;

// Preço
const Preco = styled.p`
  color: #555;
`;

// Botão com cor dinâmica
const Botao = styled.button`
  padding: 10px;
  border: none;
  border-radius: 5px;
  color: white;

  background-color: ${(props) =>
    props.adicionado ? "#198754" : "#6c757d"};
`;

function CardProduto() {
  const produto = {
    nome: "Fone Bluetooth",
    preco: "R$ 199,90",
    adicionado: false,
  };

  return (
    <Card>
      <Nome>{produto.nome}</Nome>
      <Preco>{produto.preco}</Preco>
      <Botao adicionado={produto.adicionado}>
        Adicionar ao carrinho
      </Botao>
    </Card>
  );
}

export default CardProduto;