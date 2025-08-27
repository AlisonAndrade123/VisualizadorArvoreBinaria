/**
* Define a estrutura de um nó individual na Árvore Binária.
* Cada nó contém um valor, ponteiros para os filhos esquerdo e direito,
* e um contador para lidar com valores duplicados.
*/
class Node {
   constructor(value) {
       // O valor armazenado no nó.
       this.value = value;
       // Ponteiro para o nó filho à esquerda (valores menores).
       this.left = null;
       // Ponteiro para o nó filho à direita (valores maiores).
       this.right = null;
       // Contador para registrar inserções de valores idênticos,
       // evitando a criação de nós duplicados na estrutura.
       this.count = 1;
   }
}


/**
* A classe Tree encapsula toda a lógica da Árvore Binária de Busca (BST),
* incluindo inserção, remoção, busca e diferentes tipos de travessia.
*/
class Tree {
   /**
    * O construtor inicializa a árvore com uma raiz nula,
    * indicando que a árvore está inicialmente vazia.
    */
   constructor() {
       this.root = null;
   }


   /**
    * Insere um novo valor na árvore, mantendo as propriedades da BST.
    * @param {*} value - O valor a ser inserido.
    */
   insert(value) {
       const newNode = new Node(value);


       // Caso 1: A árvore está vazia. O novo nó se torna a raiz.
       if (!this.root) {
           this.root = newNode;
           return;
       }


       let current = this.root;
       // Percorre a árvore para encontrar a posição correta para o novo nó.
       while (true) {
           // Se o valor já existe, apenas incrementa o contador.
           if (value === current.value) {
               current.count++;
               return;
           }


           // Se o valor for menor, navega para a subárvore esquerda.
           if (value < current.value) {
               if (!current.left) {
                   current.left = newNode; // Encontrou uma posição vazia.
                   return;
               }
               current = current.left;
           } else {
               // Se o valor for maior, navega para a subárvore direita.
               if (!current.right) {
                   current.right = newNode; // Encontrou uma posição vazia.
                   return;
               }
               current = current.right;
           }
       }
   }


   /**
    * Remove um valor da árvore. Este é o método público que inicia o processo.
    * @param {*} value - O valor a ser removido.
    */
   remove(value) {
       // A função auxiliar recursiva faz o trabalho pesado e atualiza a raiz, se necessário.
       this.root = this._removeNode(this.root, value);
   }


   /**
    * Função auxiliar recursiva para encontrar e remover um nó.
    * @param {Node} node - O nó atual na recursão.
    * @param {*} value - O valor a ser removido.
    * @returns {Node|null} - Retorna o nó modificado ou null para atualizar o ponteiro do pai.
    */
   _removeNode(node, value) {
       // Caso base da recursão: nó não encontrado.
       if (!node) return null;


       // Navega pela árvore para encontrar o nó a ser removido.
       if (value < node.value) {
           node.left = this._removeNode(node.left, value);
           return node;
       } else if (value > node.value) {
           node.right = this._removeNode(node.right, value);
           return node;
       } else {
           // Nó com o valor correspondente foi encontrado.


           // Se a contagem for maior que 1, apenas a decrementamos.
           if (node.count > 1) {
               node.count--;
               return node;
           }


           // Caso 1: Nó é uma folha (não tem filhos). A remoção é direta.
           if (!node.left && !node.right) return null;
          
           // Caso 2: Nó tem apenas um filho. O nó é substituído pelo seu filho.
           if (!node.left) return node.right;
           if (!node.right) return node.left;


           // Caso 3: Nó tem dois filhos (o caso mais complexo).
           // 1. Encontra o sucessor in-order (o menor nó da subárvore direita).
           const successor = this._findMinValueNode(node.right);
           // 2. Copia o valor e a contagem do sucessor para o nó atual.
           node.value = successor.value;
           node.count = successor.count;
           // 3. Remove recursivamente o nó sucessor da subárvore direita.
           node.right = this._removeNode(node.right, successor.value);
           return node;
       }
   }


   /**
    * Busca por um valor na árvore de forma iterativa.
    * @param {*} value - O valor a ser procurado.
    * @returns {boolean} - True se o valor for encontrado, senão false.
    */
   search(value) {
       let current = this.root;
       while (current) {
           if (value === current.value) return true;
           // Aproveita a propriedade da BST para uma busca eficiente.
           current = value < current.value ? current.left : current.right;
       }
       return false;
   }


   /**
    * Realiza a travessia In-Order (Esquerda, Raiz, Direita).
    * Para uma BST, esta travessia retorna os valores em ordem crescente.
    * @returns {Array} - Um array com os valores dos nós em ordem.
    */
   dfsInOrder() {
       const data = [];
       this._inOrderHelper(this.root, data);
       return data;
   }


   /** Função auxiliar recursiva para a travessia In-Order. */
   _inOrderHelper(node, data) {
       if (node) {
           this._inOrderHelper(node.left, data);
           data.push(node.value);
           this._inOrderHelper(node.right, data);
       }
   }


   /**
    * Realiza a travessia Pre-Order (Raiz, Esquerda, Direita) de forma iterativa usando uma pilha.
    * @returns {Array} - Um array com os valores dos nós na ordem pré-definida.
    */
   dfsPreOrder() {
       if (!this.root) return [];
       const data = [];
       const stack = [this.root]; // A pilha controla a ordem de visita.


       while (stack.length > 0) {
           const node = stack.pop(); // Pega o último nó da pilha (LIFO).
           data.push(node.value);
           // Empilha o filho direito PRIMEIRO, para que o esquerdo seja processado antes.
           if (node.right) stack.push(node.right);
           if (node.left) stack.push(node.left);
       }
       return data;
   }


   /**
    * Realiza a travessia Post-Order (Esquerda, Direita, Raiz).
    * @returns {Array} - Um array com os valores dos nós em pós-ordem.
    */
   dfsPostOrder() {
       const data = [];
       this._postOrderHelper(this.root, data);
       return data;
   }
  
   /** Função auxiliar recursiva para a travessia Post-Order. */
   _postOrderHelper(node, data) {
       if (node) {
           this._postOrderHelper(node.left, data);
           this._postOrderHelper(node.right, data);
           data.push(node.value);
       }
   }


   /**
    * Encontra o nó com o menor valor em uma subárvore.
    * @param {Node} node - A raiz da subárvore a ser pesquisada.
    * @returns {Node} - O nó com o menor valor.
    */
   _findMinValueNode(node) {
       let current = node;
       // O menor valor está sempre no nó mais à esquerda.
       while (current && current.left) {
           current = current.left;
       }
       return current;
   }


   /**
    * Encontra o menor valor em toda a árvore.
    * @returns {*} - O menor valor ou null se a árvore estiver vazia.
    */
   minValue() {
       if (!this.root) return null;
       return this._findMinValueNode(this.root).value;
   }


   /**
    * Calcula a altura da árvore.
    * A altura é o comprimento do caminho mais longo da raiz até um nó folha.
    * @returns {number} - A altura da árvore. Uma árvore vazia tem altura -1.
    */
   height() {
       return this._calculateHeight(this.root);
   }
  
   /** Função auxiliar recursiva para calcular a altura a partir de um nó. */
   _calculateHeight(node) {
       // Caso base: um caminho nulo tem altura -1.
       if (!node) return -1;
      
       // Calcula a altura das subárvores esquerda e direita.
       const leftHeight = this._calculateHeight(node.left);
       const rightHeight = this._calculateHeight(node.right);


       // A altura do nó é 1 (contando a si mesmo) mais a altura da subárvore mais alta.
       return 1 + Math.max(leftHeight, rightHeight);
   }


   /**
    * Prepara os dados da árvore para serem exibidos pela biblioteca Vis.js.
    * Percorre a árvore usando BFS (Busca em Largura) para coletar nós e arestas.
    * @returns {object} - Um objeto contendo um array de nós e um array de arestas.
    */
   getVisData() {
       const nodes = [];
       const edges = [];
       if (!this.root) return { nodes, edges };


       const queue = [this.root]; // Fila para a travessia BFS.
       const visited = new Set(); // Conjunto para evitar processar o mesmo nó múltiplas vezes.


       while (queue.length > 0) {
           const current = queue.shift();
          
           if (current && !visited.has(current)) {
               visited.add(current);
               // Adiciona o nó formatado para a Vis.js. O label inclui o valor e a contagem.
               nodes.push({ id: current.value, label: `Valor: ${current.value}\n(x${current.count})` });


               // Se houver filhos, adiciona-os à fila e cria as arestas correspondentes.
               if (current.left) {
                   edges.push({ from: current.value, to: current.left.value });
                   queue.push(current.left);
               }
               if (current.right) {
                   edges.push({ from: current.value, to: current.right.value });
                   queue.push(current.right);
               }
           }
       }
       return { nodes, edges };
   }
}
