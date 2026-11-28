class BstNode {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

export class BinarySearchTree {
  constructor() {
    this.root = null;
  }

  cloneTree(node = this.root) {
    if (!node) return null;
    const copy = new BstNode(node.value);
    copy.left = this.cloneTree(node.left);
    copy.right = this.cloneTree(node.right);
    return copy;
  }

  insertWithFrames(value) {
    const frames = [];
    const numericVal = Number(value);

    if (Number.isNaN(numericVal)) {
      return {
        frames: [
          {
            tree: this.cloneTree(),
            activeValue: null,
            visitedOrder: [],
            description: "Please enter a valid number to insert into the BST.",
          },
        ],
      };
    }

    if (!this.root) {
      this.root = new BstNode(numericVal);
      frames.push({
        tree: this.cloneTree(),
        activeValue: numericVal,
        visitedOrder: [numericVal],
        description: `Tree was empty; inserted ${numericVal} as the root node.`,
      });
      return { frames };
    }

    let current = this.root;
    const path = [];

    while (current) {
      path.push(current.value);
      frames.push({
        tree: this.cloneTree(),
        activeValue: current.value,
        visitedOrder: [...path],
        description:
          numericVal === current.value
            ? `Value ${numericVal} already exists in the BST (duplicates ignored).`
            : numericVal < current.value
            ? `${numericVal} < ${current.value}: moving to the left subtree.`
            : `${numericVal} > ${current.value}: moving to the right subtree.`,
      });

      if (numericVal === current.value) {
        return { frames };
      }

      if (numericVal < current.value) {
        if (!current.left) {
          current.left = new BstNode(numericVal);
          path.push(numericVal);
          frames.push({
            tree: this.cloneTree(),
            activeValue: numericVal,
            visitedOrder: [...path],
            description: `Inserted ${numericVal} as the left child of ${current.value}.`,
          });
          return { frames };
        }
        current = current.left;
      } else {
        if (!current.right) {
          current.right = new BstNode(numericVal);
          path.push(numericVal);
          frames.push({
            tree: this.cloneTree(),
            activeValue: numericVal,
            visitedOrder: [...path],
            description: `Inserted ${numericVal} as the right child of ${current.value}.`,
          });
          return { frames };
        }
        current = current.right;
      }
    }

    return { frames };
  }

  traverseWithFrames(order = "inorder") {
    const frames = [];
    const visitedOrder = [];

    const dfs = (node) => {
      if (!node) return;
      if (order === "preorder") {
        visitedOrder.push(node.value);
        frames.push({
          tree: this.cloneTree(),
          activeValue: node.value,
          visitedOrder: [...visitedOrder],
          description: `Pre-order visit: ${node.value}`,
        });
      }
      dfs(node.left);
      if (order === "inorder") {
        visitedOrder.push(node.value);
        frames.push({
          tree: this.cloneTree(),
          activeValue: node.value,
          visitedOrder: [...visitedOrder],
          description: `In-order visit: ${node.value}`,
        });
      }
      dfs(node.right);
      if (order === "postorder") {
        visitedOrder.push(node.value);
        frames.push({
          tree: this.cloneTree(),
          activeValue: node.value,
          visitedOrder: [...visitedOrder],
          description: `Post-order visit: ${node.value}`,
        });
      }
    };

    dfs(this.root);

    if (frames.length === 0) {
      frames.push({
        tree: null,
        activeValue: null,
        visitedOrder: [],
        description: "BST is empty. Insert nodes before running a traversal.",
      });
    }

    return frames;
  }
}