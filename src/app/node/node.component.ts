import { Component, input } from '@angular/core';

@Component({
  selector: 'app-node',
  imports: [],
  templateUrl: './node.html',
  styleUrl: './node.css',
})
export class NodeComponent {
  node = input.required<TreeNode>()
}
