
"""Add task details and status

Revision ID: b5bab820acf0
Revises: b884888538c2
Create Date: 2026-12-30 12:22:32.829235
"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = 'b5bab820acf0'
down_revision: Union[str, Sequence[str], None] = 'b884888538c2'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Upgrade schema."""

    # Add the new task detail columns.
    op.add_column('tasks', sa.Column('description', sa.String(), nullable=True))
    op.add_column('tasks', sa.Column('category', sa.String(), nullable=True))
    op.add_column('tasks', sa.Column('priority', sa.String(), nullable=True))
    op.add_column('tasks', sa.Column('status', sa.String(), nullable=True))
    op.add_column('tasks', sa.Column('due_date', sa.Date(), nullable=True))

    # Convert existing completed values into the new status values.
    op.execute("""
        UPDATE tasks
        SET status = CASE
            WHEN completed = TRUE THEN 'Completed'
            ELSE 'Pending'
        END
    """)

    # Make status required after filling existing records.
    op.alter_column('tasks', 'status', nullable=False)

    # Remove the old column after preserving its data.
    op.drop_column('tasks', 'completed')


def downgrade() -> None:
    """Revert the schema changes."""

    # Restore the old completed column.
    op.add_column(
        'tasks',
        sa.Column('completed', sa.Boolean(), nullable=True)
    )

    # Convert the new status values back into Boolean values.
    op.execute("""
        UPDATE tasks
        SET completed = CASE
            WHEN status = 'Completed' THEN TRUE
            ELSE FALSE
        END
    """)

    op.alter_column('tasks', 'completed', nullable=False)

    # Remove the new columns.
    op.drop_column('tasks', 'due_date')
    op.drop_column('tasks', 'status')
    op.drop_column('tasks', 'priority')
    op.drop_column('tasks', 'category')
    op.drop_column('tasks', 'description')
