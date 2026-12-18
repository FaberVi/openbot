import type { JSX } from "@solidjs/web";
import type { Tokens } from "marked";
import { ScrollEdges } from "../../components/ScrollEdges";
import { firstTextDirection } from "../../content-direction";
import { useText } from "../../text";
import { TableRows } from "./DataTable";

export function ComparisonTable(props: { table: Tokens.Table; renderCell: (cell: Tokens.TableCell) => JSX.Element }) {
  const { t } = useText();
  const renderCell = (cell: Tokens.TableCell, column: number) =>
    cell.header || column === 0 ? (
      props.renderCell(cell)
    ) : (
      <span class={cell.text === "✓" ? "message-comparison-table-yes" : "message-comparison-table-no"}>
        {cell.text}
      </span>
    );
  return (
    <ScrollEdges
      axis="x"
      class="message-table-frame"
      viewClass="message-data-table-scroll message-comparison-table-scroll"
      label={t("chat.table.comparison")}
    >
      <table
        class="message-data-table message-comparison-table"
        style={`--message-data-table-columns: ${props.table.header.length}`}
        dir={firstTextDirection([...props.table.header, ...props.table.rows.flat()].map((cell) => cell.text))}
      >
        <thead>
          <tr>
            <For each={props.table.headers}>
              {(header) => <th scope="col">{props.renderCell?.(header) ?? header}</th>}
            </For>
          </tr>
        </thead>
        <tbody>
          <For each={props.table.rows}>
            {(row) => (
              <tr>
                <For each={row}>
                  {(cell, index) => (
                    <td>
                      {index() === 0 ? (
                        (props.renderCell?.(cell) ?? cell)
                      ) : (
                        <span class={cell === "✓" ? "message-comparison-table-yes" : "message-comparison-table-no"}>
                          {cell}
                        </span>
                      )}
                    </td>
                  )}
                </For>
              </tr>
            )}
          </For>
        </tbody>
        <TableRows table={props.table} renderCell={renderCell} />
      </table>
    </ScrollEdges>
  );
}
