import Node from "./Node.js";

class LinkedList {
  constructor() {
    this.headNode = null;
  }

  head() {
    if (this.headNode) {
      return this.headNode.value;
    } else {
      return undefined;
    }
  }

  tail() {
    if (this.headNode === null) {
      return undefined;
    }

    let current = this.headNode;
    while (current.nextNode) {
      current = current.nextNode;
    }

    return current;
  }

  append(value) {
    const nextNode = new Node(value);
    if (this.headNode === null) {
      this.headNode = nextNode;
    } else {
      let current = this.headNode;
      while (current.nextNode) {
        current = current.nextNode;
      }
      current.nextNode = nextNode;
    }
  }

  prepend(value) {
    const newFirstNode = new Node(value);
    const currentFirstNode = this.headNode;

    if (currentFirstNode !== null) {
      this.headNode = newFirstNode;
      newFirstNode.nextNode = currentFirstNode;
    } else {
      this.headNode = newFirstNode;
    }
  }

  size() {
    let size = 0;
    let current = this.headNode;

    while (current) {
      current = current.nextNode;
      size++;
    }

    return size;
  }

  at(index) {
    if (index < 0) return undefined;

    let currentNode = this.headNode;
    let counter = 0;

    while (currentNode && counter < index) {
      currentNode = currentNode.nextNode;
      counter++;
    }

    return currentNode ?? undefined;
  }

  pop() {
    if (this.headNode === null) return undefined;

    const oldHead = this.headNode;
    this.headNode = this.headNode.nextNode;

    oldHead.nextNode = null;

    return oldHead;
  }

  contains(value) {
    let currentNode = this.headNode;

    while (currentNode) {
      if (currentNode.value === value) return true;
      currentNode = currentNode.nextNode;
    }

    return false;
  }

  findIndex(value) {
    let currentNode = this.headNode;
    let counter = 0;

    while (currentNode) {
      if (currentNode.value === value) return counter;
      counter++;
      currentNode = currentNode.nextNode;
    }

    return -1;
  }

  toString() {
    let currentNode = this.headNode;
    const parts = [];

    while (currentNode) {
      parts.push(`( ${currentNode.value} )`);
      currentNode = currentNode.nextNode;
    }

    parts.push("null");

    return parts.join(" -> ");
  }
}

export default LinkedList;
